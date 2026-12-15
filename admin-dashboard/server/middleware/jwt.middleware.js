const jwt = require("jsonwebtoken");
const NewUser = require("../models/user.model.js");

const jwtAuthMiddleware = async (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Unauthorized HTTP, Token not provided" });
  }

  const jwtToken = authHeader.replace("Bearer", "").trim();

  if (!jwtToken || jwtToken === "null" || jwtToken === "undefined") {
    return res
      .status(401)
      .json({ message: "Unauthorized HTTP, Invalid token" });
  }

  try {
    const isVerified = jwt.verify(jwtToken, process.env.SECRET_KEY);
    const userData = await NewUser.findOne({ email: isVerified.email }).select({
      password: 0,
    });

    if (!userData) {
      return res.status(401).json({ message: "Unauthorized, User not found" });
    }

    req.user = userData;
    req.token = jwtToken;
    req.userID = userData._id;

    return next();
  } catch (error) {
    console.error("JWT Middleware Error:", error.message);
    return res
      .status(401)
      .json({ message: "Unauthorized, Invalid or expired token" });
  }
};

module.exports = jwtAuthMiddleware;
