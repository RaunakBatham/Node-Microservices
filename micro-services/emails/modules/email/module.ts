import { Request, Response } from "express";
import EmailLog from "../../models/email-logs.model";

const nodemailer = require("nodemailer");

export async function sendEmail(req: Request, res: Response): Promise<void> {
  const emailObject: any = {
    from: `"Zavikal" <${process.env.SMTP_USER}>`, // sender address
    to: "007raunakbatham@gmail.com", // list of receivers
    subject: req.body.subject || "Hello", // Subject line
    html: req.body.html || "Hello world?", // html body
    status: "pending",
    response: "",
  };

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

    const info = await transporter.sendMail(emailObject);
    console.log(info);
    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));


    emailObject.status = "sent";
    emailObject.response = info.messageId;

    EmailLog.create(emailObject);

    res.status(200).send("Email sent successfully!");
  } catch (err: any) {
    console.error("Error while sending mail", err);
    emailObject.status = "failed";
    emailObject.response = err.message;
    EmailLog.create(emailObject);
    res.status(500).send("Error while sending mail");
  }
}
