const nodemailer = require("nodemailer");

export async function sendEmail(): Promise<void> {
  try {
    // Create a transporter for SMTP
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // upgrade later with STARTTLS
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.verify();
    console.log("Server is ready to take our messages");

    const info = await transporter.sendMail({
      from: '"Zavikal" <007raunakbatham@gmail.com>', // sender address
      to: "007raunakbatham@gmail.com", // list of receivers
      subject: "Hello", // Subject line
      //   text: "Hello world?", // plain text body
      html: "<b>Hello world?</b>", // html body
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("Error while sending mail", err);
  }
}
