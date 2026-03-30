const participantMiddleware = (req, res, next) => {
  if (req.user.role !== "participant") {
    return res.status(403).json({
      message: "Access denied. Participants only.",
    });
  }
  next();
};

module.exports = participantMiddleware;