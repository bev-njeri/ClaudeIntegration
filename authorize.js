const authorize = (...allowedRoles) => {
    return (req, res, next) => {

        // Check that authentication happened first
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required."
            });
        }

        // Check whether the user's role is permitted
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access forbidden. You do not have permission."
            });
        }

        // User has the required role
        next();
    };
};

export default authorize;