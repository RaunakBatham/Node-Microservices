import { Request, Response } from "express";
import SmsLog from "../../models/sms-logs.model";
const twilio = require("twilio");

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export async function createMessage(
  req: Request,
  res: Response
): Promise<void> {
  const smsObject: any = {
    from: req.body.from,
    to: req.body.to,
    body: req.body.body,
    status: "pending",
    response: "",
  };
  try {
    const message = await client.messages.create(smsObject);
    console.log(message);
    smsObject.status = "sent";
    smsObject.response = JSON.stringify(message);
    SmsLog.create(smsObject);
    res.status(200).send("SMS sent successfully!");
  } catch (error: any) {
    console.error("Error sending SMS:", error);
    smsObject.status = "failed";
    smsObject.response = JSON.stringify(error);
    SmsLog.create(smsObject);
    res.status(500).send("Error while sending SMS");
  }
}
