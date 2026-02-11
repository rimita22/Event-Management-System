import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "vendor", "user"], required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    category: { type: String, default: null },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

const sessionSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

const membershipSchema = new mongoose.Schema(
  {
    membershipNo: { type: String, required: true, unique: true },
    memberName: { type: String, required: true },
    email: { type: String, required: true },
    vendorId: { type: String, required: true },
    status: { type: String, required: true },
    validTill: { type: String, required: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    vendorId: { type: String, required: true },
    productName: { type: String, required: true },
    productPrice: { type: Number, required: true },
    image: { type: String, required: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

const orderSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    items: { type: [mongoose.Schema.Types.Mixed], required: true },
    details: { type: mongoose.Schema.Types.Mixed, required: true },
    totalAmount: { type: Number, required: true },
    vendorIds: { type: [String], required: true },
    status: { type: String, required: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

const guestSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    attending: { type: Boolean, required: true, default: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

const requestSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    vendorId: { type: String, required: true },
    itemName: { type: String, required: true },
    message: { type: String, default: "" },
    status: { type: String, required: true, default: "Requested" },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

export const User = mongoose.models.User || mongoose.model("User", userSchema);
export const Session = mongoose.models.Session || mongoose.model("Session", sessionSchema);
export const Membership = mongoose.models.Membership || mongoose.model("Membership", membershipSchema);
export const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
export const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
export const Guest = mongoose.models.Guest || mongoose.model("Guest", guestSchema);
export const Request = mongoose.models.Request || mongoose.model("Request", requestSchema);
