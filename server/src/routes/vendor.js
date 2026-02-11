import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { Order, Product, Request } from "../data/models.js";

const router = Router();
router.use(requireAuth, requireRole("vendor"));

router.get("/products", async (req, res, next) => {
  try {
    const products = await Product.find({ vendorId: req.user.id }, { _id: 0 }).sort({ createdAt: -1 }).lean();
    return res.json({ products });
  } catch (error) {
    next(error);
  }
});

router.post("/products", async (req, res, next) => {
  try {
    const { productName, productPrice, image } = req.body || {};
    if (!productName || !productPrice || !image) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }
    if (Number(productPrice) <= 0) {
      return res.status(400).json({ message: "Product price must be greater than 0" });
    }

    const product = await Product.create({
      id: `p-${Date.now()}`,
      vendorId: req.user.id,
      productName,
      productPrice: Number(productPrice),
      image,
    });

    return res.status(201).json({ product: { id: product.id, vendorId: product.vendorId, productName: product.productName, productPrice: product.productPrice, image: product.image } });
  } catch (error) {
    next(error);
  }
});

router.patch("/products/:id", async (req, res, next) => {
  try {
    const { productName, productPrice, image } = req.body || {};
    const product = await Product.findOne({ id: req.params.id, vendorId: req.user.id });
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (productName) product.productName = productName;
    if (productPrice !== undefined) {
      if (Number(productPrice) <= 0) return res.status(400).json({ message: "Product price must be greater than 0" });
      product.productPrice = Number(productPrice);
    }
    if (image) product.image = image;

    await product.save();
    return res.json({ product: { id: product.id, vendorId: product.vendorId, productName: product.productName, productPrice: product.productPrice, image: product.image } });
  } catch (error) {
    next(error);
  }
});

router.delete("/products/:id", async (req, res, next) => {
  try {
    const deleted = await Product.deleteOne({ id: req.params.id, vendorId: req.user.id });
    if (!deleted.deletedCount) return res.status(404).json({ message: "Product not found" });
    return res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

router.get("/requests", async (req, res, next) => {
  try {
    const requests = await Request.find({ vendorId: req.user.id }, { _id: 0 }).sort({ createdAt: -1 }).lean();
    return res.json({ requests });
  } catch (error) {
    next(error);
  }
});

router.get("/transactions", async (req, res, next) => {
  try {
    const orders = await Order.find({ vendorIds: req.user.id }, { _id: 0 }).sort({ createdAt: -1 }).lean();
    return res.json({ orders });
  } catch (error) {
    next(error);
  }
});

router.patch("/transactions/:id/status", async (req, res, next) => {
  try {
    const { status } = req.body || {};
    const allowed = ["Received", "Ready for Shipping", "Out For Delivery"];
    if (!allowed.includes(status)) return res.status(400).json({ message: "Invalid status" });

    const order = await Order.findOne({ id: req.params.id, vendorIds: req.user.id });
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    await order.save();
    return res.json({ order: { id: order.id, userId: order.userId, items: order.items, details: order.details, totalAmount: order.totalAmount, vendorIds: order.vendorIds, status: order.status, createdAt: order.createdAt } });
  } catch (error) {
    next(error);
  }
});

export default router;
