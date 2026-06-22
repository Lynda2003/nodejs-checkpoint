const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "VOTRE_EMAIL@gmail.com",
    pass: "VOTRE_MOT_DE_PASSE_APPLICATION",
  },
});

const mailOptions = {
  from: "VOTRE_EMAIL@gmail.com",
  to: "DESTINATAIRE@gmail.com",
  subject: "Test Nodemailer",
  text: "Email envoyé depuis Node.js !",
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.log("Erreur : " + err);
  } else {
    console.log("Email envoyé : " + info.response);
  }
});