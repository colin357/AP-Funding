export interface CallCashLeadData {
  name: string;
  email: string;
  phone: string;
  phoneReceived: string;
  callOrText: string;
  phoneDuration: string;
  location: string;
  customerHistory: string;
  messageCount: string;
  companyPhone: string;
  consent: boolean;
}

export interface CallCashQualificationResult {
  qualified: boolean;
  reasons: string[];
}

// The TCPA's Do Not Call provisions require more than one unwanted call or
// text from the same company within 12 months, so one message isn't enough.
const MIN_MESSAGES = 2;

function parseMessageCount(raw: string): number {
  if (!raw) return 0;
  // Pull the first number out of free-form text (handles "about 20", "20-30").
  const match = raw.replace(/,/g, "").match(/\d+/);
  if (match) {
    return parseInt(match[0], 10);
  }
  const lower = raw.toLowerCase();
  if (lower.includes("dozen")) return 12;
  if (lower.includes("hundred")) return 100;
  if (lower.includes("several") || lower.includes("many")) return 10;
  if (lower.includes("few") || lower.includes("couple")) return 3;
  if (lower.includes("one") || lower.includes("once")) return 1;
  return 5;
}

export function checkCallCashQualification(
  data: CallCashLeadData
): CallCashQualificationResult {
  const messages = parseMessageCount(data.messageCount);
  const hasCompanyNumber = data.companyPhone.replace(/[^\d]/g, "").length >= 7;

  if (messages < MIN_MESSAGES) {
    return {
      qualified: false,
      reasons: [
        "A TCPA claim generally needs more than one unwanted call or text from the same company",
      ],
    };
  }

  const reasons = [
    `About ${messages} unwanted ${data.callOrText.toLowerCase() === "call" ? "calls" : "messages"} reported from the same company`,
  ];
  if (hasCompanyNumber) {
    reasons.push("You have the number they contacted you from");
  }

  return { qualified: true, reasons };
}
