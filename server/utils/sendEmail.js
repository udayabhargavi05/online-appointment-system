const nodemailer = require("nodemailer");
const QRCode = require("qrcode");

// 1️⃣ Mail to the user (Feedback Acknowledgement)
const sendFeedbackAcknowledgement = async (user) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Thank you for your feedback!",
      text: `Dear ${user.name}, we have received your feedback: "${user.feedback}". 
We will get back to serve you better. Please check your ${user.email} frequently.`,
    };

    await transporter.sendMail(mailOptions);
    console.log("Acknowledgement mail sent to user");
  } catch (error) {
    console.error("Error sending acknowledgement:", error);
  }
};

// 2️⃣ Mail to Admin/Team (Feedback Notification)
const sendFeedbackNotification = async (user) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `${user.name} sent feedback with ${user.email}`,
      html: `
        <p><b>Dear Admin,</b></p>
        <p>${user.name} has shared their feedback:</p>
        <blockquote>${user.feedback}</blockquote>
        <p>You can follow up using their email: <b>${user.email}</b></p>
        <br/>
        <p>Best regards,<br/>Team Clinic Ease</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Notification mail sent to admin");
  } catch (error) {
    console.error("Error sending notification:", error);
  }
};

// 3️⃣ Mail to user (Appointment Confirmation with QR Code)
const sendAppointmentMail = async (doctor, patientEmail, date, time) => {
  try {
    const appointmentDateTime = new Date(`${date}T${time}:00`);

    // Format date & time in IST
    const formattedDate = appointmentDateTime.toLocaleDateString("en-IN", {
      day: "2-digit", month: "2-digit", year: "numeric"
    });
    const formattedTime = appointmentDateTime.toLocaleTimeString("en-IN", {
      hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata"
    });

    // Generate QR code
    const qrData = `Doctor: ${doctor.name}
Specialization: ${doctor.specialization}
Date: ${formattedDate}
Time: ${formattedTime}
Patient Email: ${patientEmail}`;
    const qrCodeUrl = await QRCode.toDataURL(qrData);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: patientEmail,
      subject: "Appointment Confirmed!",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #2c3e50;">Appointment Confirmed!</h2>
          <p><b>Doctor:</b> ${doctor.name}</p>
          <p><b>Specialization:</b> ${doctor.specialization}</p>
          <p><b>Date:</b> ${formattedDate}</p>
          <p><b>Time:</b> ${formattedTime}</p>
          <br/>
          <p>Please keep this QR Code for verification at the clinic:</p>
          <img src="${qrCodeUrl}" alt="QR Code" style="margin-top:10px;"/>
          <br/><br/>
          <p style="color:#555;">Best regards,<br/>Team Clinic Ease</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Appointment confirmation mail sent!");
  } catch (err) {
    console.error("Error sending appointment mail:", err);
  }
};

module.exports = {
  sendFeedbackAcknowledgement,
  sendFeedbackNotification,
  sendAppointmentMail,
};
