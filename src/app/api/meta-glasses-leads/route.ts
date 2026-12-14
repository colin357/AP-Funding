import { NextRequest, NextResponse } from "next/server";
import twilio from "twilio";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      glassesModel,
      purchaseTimeframe,
      stillOwn,
      arbitrationStatus,
      lawFirm,
      location,
      consent,
      maxAdvance,
    } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required" },
        { status: 400 }
      );
    }

    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_PHONE_NUMBER;
    const toNumber = process.env.NOTIFICATION_PHONE_NUMBER;

    if (accountSid && authToken && fromNumber && toNumber) {
      const client = twilio(accountSid, authToken);

      const messageBody = [
        `🚨 NEW META GLASSES LEAD - Call Cash`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Glasses model: ${glassesModel}`,
        `Purchased: ${purchaseTimeframe}`,
        `Still owns glasses: ${stillOwn}`,
        `Arbitration status: ${arbitrationStatus}`,
        `Law firm: ${lawFirm}`,
        `Location: ${location}`,
        `Consent to contact: ${consent ? "Yes" : "No"}`,
        `Advance requested: up to $${maxAdvance?.toLocaleString()}`,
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
      console.log("New Meta glasses lead received:", {
        name,
        email,
        phone,
        glassesModel,
        purchaseTimeframe,
        stillOwn,
        arbitrationStatus,
        lawFirm,
        location,
        consent,
      });
    }

    try {
      const webhookRes = await fetch("https://services.leadconnectorhq.com/hooks/8fXIfEtviATXY6g4R9f9/webhook-trigger/a4c9a9e6-d0fe-431f-9231-4fed74fcf740", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "meta-glasses",
          name,
          email,
          phone,
          glassesModel,
          purchaseTimeframe,
          stillOwn,
          arbitrationStatus,
          lawFirm,
          location,
          consent,
          maxAdvance,
        }),
      });
      if (!webhookRes.ok) {
        throw new Error(`Webhook responded ${webhookRes.status}`);
      }
    } catch (webhookError) {
      console.error("Failed to send Meta glasses lead to LeadConnector:", webhookError);
      // Tell the browser so it does not count a Lead that never arrived.
      return NextResponse.json(
        { error: "Failed to deliver lead" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error processing Meta glasses lead:", error);
    return NextResponse.json(
      { error: "Failed to process lead" },
      { status: 500 }
    );
  }
}
