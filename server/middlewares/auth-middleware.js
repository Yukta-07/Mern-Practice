const jwt = require('jsonwebtoken');
const User = require("../Models/user-model");
require('dotenv').config();

const authMiddleware = async (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ message: "Unauthorized, token not provided" });
    }

    // Trim and remove "Bearer " from the token
    const jwtToken = token.replace("Bearer ", "").trim();
    console.log("This is the token from auth middleware:", jwtToken);

    try {
        const isVerified = jwt.verify(jwtToken, process.env.JWT_SECRET_KEY);
        console.log("Token verification result:", isVerified);

        // Ensure the token contains necessary information
        if (!isVerified || !isVerified.email) {
            return res.status(403).json({ message: "Invalid Token" });
        }

        // Find the user by email, excluding the password
        const userData = await User.findOne({ email: isVerified.email }).select('-password');
        console.log("User data from database:", userData);

        if (!userData) {
            return res.status(404).json({ message: "User not found" });
        }

        // Attach user data and token to the request object
        req.user = userData;
        req.token = jwtToken;  
        req.userId = userData._id;

        // Call the next middleware or route handler
        next();
    } catch (error) {
        console.error("Token verification error:", error);
        return res.status(401).json({ message: "Invalid Token" });
    }
};

module.exports = authMiddleware;
