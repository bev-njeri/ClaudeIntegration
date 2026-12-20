import express from "express";
import authenticate from "../middleware/employeeAuthenticator.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// GET /api/employee/dashboard
router.get(
    "/dashboard",
    authenticate,
    authorize("employee"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome to the employee dashboard.",
            employee: req.user.name,
            role: req.user.role
        });
    }
);

export default router;