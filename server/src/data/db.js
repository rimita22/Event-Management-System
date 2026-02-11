import mongoose from "mongoose";
import { Membership, Product, User } from "./models.js";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI is required in server/.env");
}

function toDateOnly(daysToAdd = 0) {
  const d = new Date();
  d.setDate(d.getDate() + daysToAdd);
  return d.toISOString().slice(0, 10);
}

export async function initDb() {
  await mongoose.connect(mongoUri, { dbName: process.env.MONGODB_DB || "event_management_system" });

  const usersCount = await User.countDocuments();
  if (usersCount > 0) return;

  await User.insertMany([
    {
      id: "u-admin-1",
      userId: "admin1",
      password: "admin123",
      role: "admin",
      name: "Admin",
      email: "admin1@mail.com",
    },
    {
      id: "u-vendor-1",
      userId: "vendor1",
      password: "vendor123",
      role: "vendor",
      name: "Vendor One",
      email: "vendor1@mail.com",
      category: "Florist",
    },
    {
      id: "u-user-1",
      userId: "user1",
      password: "user123",
      role: "user",
      name: "User One",
      email: "user1@mail.com",
    },
  ]);

  await Product.insertMany([
    { id: "p-1", vendorId: "u-vendor-1", productName: "Rose Decoration", productPrice: 100, image: "rose.jpg" },
    { id: "p-2", vendorId: "u-vendor-1", productName: "Flower Stage", productPrice: 200, image: "stage.jpg" },
  ]);

  await Membership.create({
    membershipNo: "M-1001",
    memberName: "Vendor One",
    email: "vendor1@mail.com",
    vendorId: "u-vendor-1",
    status: "active",
    validTill: toDateOnly(180),
  });
}
