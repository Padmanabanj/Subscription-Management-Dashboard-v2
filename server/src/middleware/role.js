export const adminOnly = (req, res, next) => {
  try {
    // Check if user exists in request (should come after auth middleware)
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    // Check if user has admin role
    if (req.user.role !== "admin") {
      return res.status(403).json({ 
        message: "Access denied. Admin privileges required." 
      });
    }

    next();
    
  } catch (err) {
    console.error("Admin middleware error:", err);
    res.status(500).json({ message: "Authorization check failed" });
  }
};