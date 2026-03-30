const Participant = require("../models/participant.model");

// GET /api/participants/profile
const getProfile = async (req, res) => {
  try {
    const participant = await Participant.findById(req.user.id)
      .select("-password")
      .populate("events", "title date location");

    if (!participant) {
      return res.status(404).json({ message: "Participant not found." });
    }

    res.status(200).json({ participant });
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

// PUT /api/participants/profile
const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const updated = await Participant.findByIdAndUpdate(
      req.user.id,
      { name, email },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updated) {
      return res.status(404).json({ message: "Participant not found." });
    }

    res.status(200).json({ message: "Profile updated.", participant: updated });
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

// GET /api/participants/events
const getMyEvents = async (req, res) => {
  try {
    const participant = await Participant.findById(req.user.id)
      .select("events")
      .populate("events", "title date location description");

    if (!participant) {
      return res.status(404).json({ message: "Participant not found." });
    }

    res.status(200).json({ events: participant.events });
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

module.exports = { getProfile, updateProfile, getMyEvents };