
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/employees.js";
import authenticate from "../middleware/employeeAuthenticator.js";
const router = express.Router();


// POST /api/auth/login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password ||
            typeof email !== "string" ||
            typeof password !== "string") {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        // Find the user
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        // Use a generic error to avoid revealing whether an account exists
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Check account status
        if (!user.isActive) {
            return res.status(403).json({
                message: "This account is inactive. Contact your administrator."
            });
        }

        // Verify password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                userId: user._id.toString(),
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        
        // Send response
        return res.status(200).json({
            message: "Login successful.",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            message: "An internal server error occurred."
        });
    }
});
//GET /api/auth/me
        router.get("/me", authenticate, (req, res) => {
            res.status(200).json({
                message: "Authentication successfull.",
                user: {
                    id: req.user._id,
                    name: req.user.name,
                    email: req.user.email,
                    role: req.user.role
                }
            });
        });

console.log("GET request - User found:", User ? "YES" : "NO");
//console.log("GET request - User ID:", user._id);

export default router;
