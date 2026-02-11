import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { Guest, Order, Product, Request, User } from "../data/models.js";

const router = Router();
router.use(requireAuth, requireRole("user"));

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.get("/vendors", async (req, res, next) => {
  try {
    const filter = { role: "vendor" };
    if (req.query.category) filter.category = req.query.category;

    const vendors = await User.find(filter, { _id: 0, id: 1, name: 1, email: 1, category: 1 }).sort({ createdAt: -1 }).lean();
    return res.json({ vendors });
  } catch (error) {
    next(error);
  }
});

router.get("/vendors/:vendorId/products", async (req, res, next) => {
  try {
    const products = await Product.find({ vendorId: req.params.vendorId }, { _id: 0 }).sort({ createdAt: -1 }).lean();
    return res.json({ products });
  } catch (error) {
    next(error);
  }
});

router.post("/requests", async (req, res, next) => {
  try {
    const { vendorId, itemName, message } = req.body || {};
    if (!vendorId || !itemName) return res.status(400).json({ message: "Vendor and item name are required" });

    const vendor = await User.findOne({ id: vendorId, role: "vendor" }).lean();
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    const request = await Request.create({
      id: `req-${Date.now()}`,
      userId: req.user.id,
      vendorId,
      itemName,
      message: message || "",
      status: "Requested",
    });

    return res.status(201).json({ request });
  } catch (error) {
    next(error);
  }
});

router.post("/orders", async (req, res, next) => {
  try {
    const { items, totalAmount, details } = req.body || {};
    if (!Array.isArray(items) || !items.length || !totalAmount || !details) {
      return res.status(400).json({ message: "Invalid order payload" });
    }

    const required = ["name", "number", "email", "paymentMethod", "address", "state", "city", "pinCode"];
    for (const key of required) {
      if (!details[key]) return res.status(400).json({ message: `${key} is required` });
    }

    if (!isValidEmail(details.email)) return res.status(400).json({ message: "Invalid email" });

    const vendorIds = [...new Set(items.map((i) => i.vendorId).filter(Boolean))];
    const order = await Order.create({
      id: `ord-${Date.now()}`,
      userId: req.user.id,
      items,
      details,
      totalAmount: Number(totalAmount),
      vendorIds,
      status: "Received",
    });

    return res.status(201).json({ order: { ...order.toObject(), _id: undefined, __v: undefined } });
  } catch (error) {
    next(error);
  }
});

router.get("/orders", async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user.id }, { _id: 0 }).sort({ createdAt: -1 }).lean();
    return res.json({ orders });
  } catch (error) {
    next(error);
  }
});

router.get("/guest-list", async (req, res, next) => {
  try {
    const guests = await Guest.find({ userId: req.user.id }, { _id: 0 }).sort({ createdAt: -1 }).lean();
    return res.json({ guests });
  } catch (error) {
    next(error);
  }
});

router.post("/guest-list", async (req, res, next) => {
  try {
    const { name, email, attending } = req.body || {};
    if (!name || !email) return res.status(400).json({ message: "Name and email are required" });
    if (!isValidEmail(email)) return res.status(400).json({ message: "Invalid email" });

    const guest = await Guest.create({
      id: `g-${Date.now()}`,
      userId: req.user.id,
      name,
      email,
      attending: Boolean(attending),
    });

    return res.status(201).json({ guest: { ...guest.toObject(), _id: undefined, __v: undefined } });
  } catch (error) {
    next(error);
  }
});

router.patch("/guest-list/:id", async (req, res, next) => {
  try {
    const { name, email, attending } = req.body || {};
    const guest = await Guest.findOne({ id: req.params.id, userId: req.user.id });
    if (!guest) return res.status(404).json({ message: "Guest not found" });

    if (email && !isValidEmail(email)) return res.status(400).json({ message: "Invalid email" });
    if (name) guest.name = name;
    if (email) guest.email = email;
    if (attending !== undefined) guest.attending = Boolean(attending);
    await guest.save();

    return res.json({ guest: { ...guest.toObject(), _id: undefined, __v: undefined } });
  } catch (error) {
    next(error);
  }
});

router.delete("/guest-list/:id", async (req, res, next) => {
  try {
    const deleted = await Guest.deleteOne({ id: req.params.id, userId: req.user.id });
    if (!deleted.deletedCount) return res.status(404).json({ message: "Guest not found" });
    return res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

export default router;
