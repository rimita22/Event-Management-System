import { Session, User } from "../data/models.js";

export async function requireAuth(req, res, next) {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Missing token" });
    }

    const token = auth.slice(7);
    const session = await Session.findOne({ token }).lean();
    if (!session) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const user = await User.findOne({ id: session.userId }).lean();
    if (!user) {
      return res.status(401).json({ message: "Session user not found" });
    }

    req.user = {
      id: user.id,
      userId: user.userId,
      email: user.email,
      role: user.role,
      name: user.name,
    };
    req.token = token;
    next();
  } catch (error) {
    next(error);
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
}
