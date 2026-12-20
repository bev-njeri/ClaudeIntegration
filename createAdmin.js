
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import connectDB from "../config/database.js";
import User from "../model /employees.js";

const createAdmin = async () => {
    try {
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        // Check that all admin details are provided
        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Missing admin credentials in .env");
        }

        if (ADMIN_PASSWORD.length < 12) {
            throw new Error("Admin password must be at least 12 characters.");
        }

        const email = ADMIN_EMAIL.trim().toLowerCase();

        // Connect to MongoDB
        await connectDB();

        // Check whether this account already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            throw new Error("An account with this email already exists.");
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

        // Create the administrator
        const admin = await User.create({
            name: ADMIN_NAME.trim(),
            email,
            password: hashedPassword,
            role: "admin",
            isActive: true
        });

        console.log("Admin account created successfully!");
        console.log("Admin ID:", admin._id);
        console.log("Admin email:", admin.email);
        console.log("Admin role:", admin.role);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
