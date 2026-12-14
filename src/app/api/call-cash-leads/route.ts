import { NextRequest, NextResponse } from "next/server";
import twilio from "twilio";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      phoneReceived,
      callOrText,
      phoneDuration,
      location,
      customerHistory,
      messageCount,
      companyPhone,
      consent,
      estimateLow,
      estimateHigh,
    } = body;

    // Validate required fields
    if (!name || !email || !phone || !phoneReceived) {
      return NextResponse.json(
        { error: "Name, email, phone, and the number that received the messages are required" },
        { status: 400 }
      );
    }

    // Send Twilio SMS notification
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_PHONE_NUMBER;
    const toNumber = process.env.NOTIFICATION_PHONE_NUMBER;

    if (accountSid && authToken && fromNumber && toNumber) {
      const client = twilio(accountSid, authToken);

      const messageBody = [
        `🚨 NEW CALL CASH LEAD - Call Cash`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Number that received messages: ${phoneReceived}`,
        `Call or text: ${callOrText}`,
        `Had number for: ${phoneDuration}`,
        `Location: ${location}`,
        `Customer history: ${customerHistory}`,
        `Est. # of messages: ${messageCount}`,
        `Spammer's number: ${companyPhone}`,
        `Consent to contact: ${consent ? "Yes" : "No"}`,
        `Estimated Advance: $${estimateLow?.toLocaleString()} - $${estimateHigh?.toLocaleString()}`,
        ``,
        `Follow up ASAP!`,
      ].join("\n");

      try {
        await client.messages.create({
          body: messageBody,
          from: fromNumber,
          to: toNumber,
        });
      } catch (smsError) {
        // An SMS failure must never stop the lead reaching the CRM.
        console.error("SMS notification failed:", smsError);
      }
    } else {
      console.warn(
        "Twilio credentials not configured. SMS notification skipped."
      );
      console.log("New Call Cash lead received:", {
        name,
        email,
        phone,
        phoneReceived,
        callOrText,
        phoneDuration,
        location,
          customerHistory,
          messageCount,
        companyPhone,
          consent,
      });
    }

    // Send lead data to the GHL (LeadConnector) inbound webhook
    try {
      const webhookRes = await fetch("https://services.leadconnectorhq.com/hooks/8fXIfEtviATXY6g4R9f9/webhook-trigger/e8473825-ef88-4ee1-951b-c0e3ff21b4e7", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "call-cash",
          name,
          email,
          phone,
          phoneReceived,
          callOrText,
          phoneDuration,
          location,
              customerHistory,
              messageCount,
          companyPhone,
              consent,
          estimateLow,
          estimateHigh,
        }),
      });
      if (!webhookRes.ok) {
        throw new Error(`Webhook responded ${webhookRes.status}`);
      }
    } catch (webhookError) {
      console.error("Failed to send Call Cash lead to GHL:", webhookError);
      // Tell the browser so it does not count a Lead that never arrived.
      return NextResponse.json(
        { error: "Failed to deliver lead" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error processing Call Cash lead:", error);
    return NextResponse.json(
      { error: "Failed to process lead" },
      { status: 500 }
    );
  }
}
