const { sendFeedbackAcknowledgement, sendFeedbackNotification } = require("../utils/sendEmail");

exports.submitFeedback = async (req, res) => {
  try {
    const { name, email, feedback } = req.body;

    // Save feedback in DB if required
    // const newFeedback = await Feedback.create({ name, email, feedback });

    // Send emails
    await sendFeedbackAcknowledgement({ name, email, feedback });
    await sendFeedbackNotification({ name, email, feedback });

    res.status(200).json({ msg: "Feedback received and emails sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error while sending feedback emails" });
  }
};
