import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { Membership, User } from "../data/models.js";

const router = Router();
router.use(requireAuth, requireRole("admin"));

function addDuration(baseDate, action) {
  const date = new Date(baseDate);
  if (action === "6_months" || action === "extend_6_months") date.setMonth(date.getMonth() + 6);
  if (action === "1_year" || action === "extend_1_year") date.setFullYear(date.getFullYear() + 1);
  if (action === "2_years") date.setFullYear(date.getFullYear() + 2);
  return date.toISOString().slice(0, 10);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function userJson(u) {
  return { id: u.id, userId: u.userId, role: u.role, name: u.name, email: u.email, category: u.category || null };
}

async function createManagedUser({ role, name, email, password, category }) {
  const existing = await User.findOne({ email }).lean();
  if (existing) {
    const err = new Error("Email already exists");
    err.status = 409;
    throw err;
  }

  const count = await User.countDocuments({ role });
  const rolePrefix = role === "vendor" ? "vendor" : "user";
  const created = await User.create({
    id: `u-${role}-${Date.now()}`,
    userId: `${rolePrefix}${count + 1}`,
    role,
    name,
    email,
    password,
    category: role === "vendor" ? category : null,
  });

  return created;
}

router.post("/memberships", async (req, res, next) => {
  try {
    const { membershipNo, memberName, email, vendorId, duration } = req.body || {};
    if (!membershipNo || !memberName || !email || !vendorId || !duration) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }

    if (!isValidEmail(email)) return res.status(400).json({ message: "Invalid email" });

    const vendor = await User.findOne({ id: vendorId, role: "vendor" }).lean();
    if (!vendor) return res.status(400).json({ message: "Vendor not found" });

    const exists = await Membership.findOne({ membershipNo }).lean();
    if (exists) return res.status(409).json({ message: "Membership number already exists" });

    const membership = await Membership.create({
      membershipNo,
      memberName,
      email,
      vendorId,
      status: "active",
      validTill: addDuration(new Date(), duration),
    });

    return res.status(201).json({
      membership: {
        membershipNo: membership.membershipNo,
        memberName: membership.memberName,
        email: membership.email,
        vendorId: membership.vendorId,
        status: membership.status,
        validTill: membership.validTill,
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get("/memberships/:membershipNo", async (req, res, next) => {
  try {
    const membership = await Membership.findOne({ membershipNo: req.params.membershipNo }).lean();
    if (!membership) return res.status(404).json({ message: "Membership not found" });

    return res.json({ membership });
  } catch (error) {
    next(error);
  }
});

router.patch("/memberships/:membershipNo", async (req, res, next) => {
  try {
    const membership = await Membership.findOne({ membershipNo: req.params.membershipNo });
    if (!membership) return res.status(404).json({ message: "Membership not found" });

    const { action } = req.body || {};
    if (!["extend_6_months", "extend_1_year", "cancel"].includes(action)) {
      return res.status(400).json({ message: "Invalid update action" });
    }

    if (action === "cancel") {
      membership.status = "cancelled";
    } else {
      membership.status = "active";
      membership.validTill = addDuration(membership.validTill, action);
    }
    await membership.save();

    return res.json({ membership });
  } catch (error) {
    next(error);
  }
});

router.get("/users", async (_req, res, next) => {
  try {
    const users = await User.find({ role: "user" }, { _id: 0, id: 1, userId: 1, role: 1, name: 1, email: 1, category: 1 }).sort({ createdAt: -1 }).lean();
    return res.json({ users });
  } catch (error) {
    next(error);
  }
});

router.post("/users", async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) return res.status(400).json({ message: "All fields are mandatory" });
    if (!isValidEmail(email)) return res.status(400).json({ message: "Invalid email" });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 chars" });

    const user = await createManagedUser({ role: "user", name, email, password });
    return res.status(201).json({ user: userJson(user) });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    next(error);
  }
});

router.patch("/users/:id", async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    const user = await User.findOne({ id: req.params.id, role: "user" });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (email && !isValidEmail(email)) return res.status(400).json({ message: "Invalid email" });
    if (email && email !== user.email) {
      const exists = await User.findOne({ email }).lean();
      if (exists) return res.status(409).json({ message: "Email already exists" });
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = password;
    await user.save();

    return res.json({ user: userJson(user) });
  } catch (error) {
    next(error);
  }
});

router.delete("/users/:id", async (req, res, next) => {
  try {
    const deleted = await User.deleteOne({ id: req.params.id, role: "user" });
    if (!deleted.deletedCount) return res.status(404).json({ message: "User not found" });
    return res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

router.get("/vendors", async (_req, res, next) => {
  try {
    const vendors = await User.find({ role: "vendor" }, { _id: 0, id: 1, userId: 1, role: 1, name: 1, email: 1, category: 1 }).sort({ createdAt: -1 }).lean();
    return res.json({ vendors });
  } catch (error) {
    next(error);
  }
});

router.post("/vendors", async (req, res, next) => {
  try {
    const { name, email, password, category } = req.body || {};
    if (!name || !email || !password || !category) return res.status(400).json({ message: "All fields are mandatory" });
    if (!isValidEmail(email)) return res.status(400).json({ message: "Invalid email" });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 chars" });

    const vendor = await createManagedUser({ role: "vendor", name, email, password, category });
    return res.status(201).json({ vendor: userJson(vendor) });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    next(error);
  }
});

router.patch("/vendors/:id", async (req, res, next) => {
  try {
    const { name, email, password, category } = req.body || {};
    const vendor = await User.findOne({ id: req.params.id, role: "vendor" });
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    if (email && !isValidEmail(email)) return res.status(400).json({ message: "Invalid email" });
    if (email && email !== vendor.email) {
      const exists = await User.findOne({ email }).lean();
      if (exists) return res.status(409).json({ message: "Email already exists" });
    }

    if (name) vendor.name = name;
    if (email) vendor.email = email;
    if (password) vendor.password = password;
    if (category) vendor.category = category;
    await vendor.save();

    return res.json({ vendor: userJson(vendor) });
  } catch (error) {
    next(error);
  }
});

router.delete("/vendors/:id", async (req, res, next) => {
  try {
    const deleted = await User.deleteOne({ id: req.params.id, role: "vendor" });
    if (!deleted.deletedCount) return res.status(404).json({ message: "Vendor not found" });
    return res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

export default router;
