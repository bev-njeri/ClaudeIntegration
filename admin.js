import express from "express";
import authenticate from "../middleware/employeeAuthenticator.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// GET /api/admin/dashboard
router.get(
    "/dashboard",
    authenticate,
    authorize("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome to the admin dashboard.",
            admin: req.user.name,
            role: req.user.role
        });
    }
);

export default router;