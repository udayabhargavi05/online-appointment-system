const express = require("express");
const router = express.Router();
const { sendFeedbackAcknowledgement, sendFeedbackNotification } = require("../utils/sendEmail");

// POST /api/feedback
router.post("/", async (req, res) => {
  try {
    const { name, email, feedback } = req.body;

    if (!name || !email || !feedback) {
      return res.status(400).json({ msg: "Please provide name, email, and feedback" });
    }

    // 👉 If you want, you can save feedback to DB here
    // const newFeedback = new Feedback({ name, email, feedback });
    // await newFeedback.save();

    // Send acknowledgement mail to user
    await sendFeedbackAcknowledgement({ name, email, feedback });

    // Send notification mail to admin/team
    await sendFeedbackNotification({ name, email, feedback });

    res.status(200).json({ msg: "Feedback received and emails sent successfully" });
  } catch (error) {
    console.error("Error in feedback route:", error);
    res.status(500).json({ msg: "Error while sending feedback emails" });
  }
});

module.exports = router;
