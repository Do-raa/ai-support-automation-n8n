const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve the form (frontend)
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// Handle form submission
app.post("/send", (req, res) => {
  console.log("📨 Form data received:", req.body);  // <--- Debug
  const { to, subject, body } = req.body;

  // Configure transport for MailHog
  const transporter = nodemailer.createTransport({
    host: "localhost",
    port: 1025,
    secure: false
  });

  // Send mail
  transporter.sendMail(
    {
      from: "student@university.local",
      to,
      subject,
      text: body
    },
    (err, info) => {
      if (err) {
        console.error("❌ Error:", err);
        res.send("Failed to send email.");
      } else {
        console.log("📩 Sent:", info.messageId);
        res.send("✅ Email sent successfully!");
      }
    }
  );
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
