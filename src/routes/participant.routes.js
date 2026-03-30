const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware"); 
const participantMiddleware = require("../middlewares/participant.middleware");
const { getProfile, updateProfile, getMyEvents } = require("../controllers/participant.controller");

router.use(authMiddleware);         
router.use(participantMiddleware);  

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.get("/events", getMyEvents);

module.exports = router;