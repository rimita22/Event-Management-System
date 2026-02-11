import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { Order } from "../data/models.js";

const router = Router();
router.use(requireAuth, requireRole("admin", "user"));

router.get("/orders", async (req, res, next) => {
  try {
    const filter = req.user.role === "admin" ? {} : { userId: req.user.id };
    const orders = await Order.find(filter, { _id: 0 }).sort({ createdAt: -1 }).lean();
    return res.json({ orders });
  } catch (error) {
    next(error);
  }
});

export default router;
