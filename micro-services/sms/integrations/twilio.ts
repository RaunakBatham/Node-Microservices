import SmsLog from "../models/smslog.model";

// Download the helper library from https://www.twilio.com/docs/node/install
const twilio = require("twilio"); // Or, for ESM: import twilio from "twilio";

// Find your Account SID and Auth Token at twilio.com/console
// and set the environment variables. See http://twil.io/secure
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export async function createMessage(to: string, from: string, body: string) {
  try {
    const message = await client.messages.create({
      body: body,
      from: from,
      to: to,
    });
    console.log(message);
    SmsLog.create({
      to: to,
      from: from,
      body: body,
      status: "success",
      providerResponse: JSON.stringify(message),
    });
  } catch (error: any) {
    // log error to db
    SmsLog.create({
      to: to,
      from: from,
      body: body,
      status: "failed",
      providerResponse: JSON.stringify(error),
      errorMessage: error.message || "Unknown error",
    });
    console.error("Error sending SMS:", error);
  }
}
