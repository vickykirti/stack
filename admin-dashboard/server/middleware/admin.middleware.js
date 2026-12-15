const adminMiddleWare = async (req, res, next) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ message: "Unauthorized, User not authenticated" });
    }

    if (!req.user.isAdmin) {
      return res
        .status(403)
        .json({ message: "Access Denied, User is not an admin." });
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = adminMiddleWare;
