import { Router } from "express";
import { createToken } from "../utils/token.js";
import { requireAuth } from "../middleware/auth.js";
import { Session, User } from "../data/models.js";

const router = Router();

router.post("/login", async (req, res, next) => {
  try {
    const { email, password, role } = req.body || {};

    if (!email || !password || !role) {
      return res.status(400).json({ message: "Email, password, and role are required" });
    }

    const user = await User.findOne({ email, password, role }).lean();
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = createToken();
    await Session.create({ token, userId: user.id });

    return res.json({
      token,
      user: {
        id: user.id,
        userId: user.userId,
        email: user.email,
        role: user.role,
        name: user.name,
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get("/me", requireAuth, (req, res) => {
  return res.json({ user: req.user });
});

router.post("/logout", requireAuth, async (req, res, next) => {
  try {
    await Session.deleteOne({ token: req.token });
    return res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

async function createUserByRole({ name, email, password, category, rolePrefix, role }) {
  const existing = await User.findOne({ email }).lean();
  if (existing) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    throw error;
  }

  const count = await User.countDocuments({ role });
  const nextNo = count + 1;

  const user = {
    id: `u-${role}-${Date.now()}`,
    userId: `${rolePrefix}${nextNo}`,
    password,
    role,
    name,
    email,
    ...(category ? { category } : {}),
  };

  await User.create(user);
  return user;
}

router.post("/vendor-signup", async (req, res, next) => {
  try {
    const { name, email, password, category } = req.body || {};
    if (!name || !email || !password || !category) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }

    const vendor = await createUserByRole({
      name,
      email,
      password,
      category,
      rolePrefix: "vendor",
      role: "vendor",
    });

    return res.status(201).json({
      vendor: { id: vendor.id, userId: vendor.userId, name: vendor.name, email: vendor.email, category: vendor.category },
    });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ message: error.message });
    next(error);
  }
});

router.post("/user-signup", async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }

    const user = await createUserByRole({
      name,
      email,
      password,
      rolePrefix: "user",
      role: "user",
    });

    return res.status(201).json({
      user: { id: user.id, userId: user.userId, name: user.name, email: user.email },
    });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ message: error.message });
    next(error);
  }
});

router.post("/admin-signup", async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }

    const admin = await createUserByRole({
      name,
      email,
      password,
      rolePrefix: "admin",
      role: "admin",
    });

    return res.status(201).json({
      admin: { id: admin.id, userId: admin.userId, name: admin.name, email: admin.email },
    });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ message: error.message });
    next(error);
  }
});

export default router;
