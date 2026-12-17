"use client";

import { submitLead } from "@/lib/metaPixel";
import { useState, useRef, useEffect, FormEvent } from "react";
import {
  checkCallCashQualification,
  CallCashLeadData,
  CallCashQualificationResult,
} from "@/lib/callCashQualification";

type Step =
  | "greeting"
  | "phoneReceived"
  | "callOrText"
  | "companyPhone"
  | "phoneDuration"
  | "location"
  | "customerHistory"
  | "messageCount"
  | "name"
  | "email"
  | "consent"
  | "checking"
  | "result"
  | "done";

interface Message {
  role: "bot" | "user";
  text: string;
  result?: CallCashQualificationResult;
}

interface CallCashChatbotProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const GREETING =
  "Hi there! I'm Callie, your assistant at Call Cash.\n\nIf a company has been hitting your phone with spam texts or robocalls, you may have a claim under the Telephone Consumer Protection Act (TCPA).\n\nI'll ask you a few quick questions to see if you qualify. First, what is the phone number that you received the messages at?";

export default function CallCashChatbot({
  isOpen,
  setIsOpen,
}: CallCashChatbotProps) {
  const [step, setStep] = useState<Step>("greeting");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [leadData, setLeadData] = useState<Partial<CallCashLeadData>>({});
  const [isTyping, setIsTyping] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && !hasGreeted) {
      setHasGreeted(true);
      addBotMessage(GREETING, "phoneReceived");
    }
  }, [isOpen, hasGreeted]);

  useEffect(() => {
    if (
      isOpen &&
      inputRef.current &&
      step !== "callOrText" &&
      step !== "consent" &&
      step !== "checking" &&
      step !== "result" &&
      step !== "done"
    ) {
      inputRef.current.focus();
    }
  }, [isOpen, step, isTyping]);

  const addBotMessage = (text: string, nextStep: Step) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text }]);
      setStep(nextStep);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  const addBotResult = (text: string, result: CallCashQualificationResult) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text, result },
      ]);
      setStep("done");
      setIsTyping(false);
    }, 2000);
  };

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone: string) => {
    // Accept international formats (e.g. +44 20 7946 0958, +91 98765-43210):
    // strip everything but digits and check against the E.164 length range.
    const digits = phone.replace(/[^\d]/g, "");
    return digits.length >= 7 && digits.length <= 15;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userInput = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userInput }]);
    setInput("");

    switch (step) {
      case "phoneReceived":
        if (!validatePhone(userInput)) {
          addBotMessage(
            "That doesn't look like a valid phone number. Could you try again with the full number where you got the messages?",
            "phoneReceived"
          );
          return;
        }
        setLeadData((prev) => ({ ...prev, phoneReceived: userInput }));
        addBotMessage("Thanks! Was it a call or a text?", "callOrText");
        break;

      case "companyPhone":
        setLeadData((prev) => ({ ...prev, companyPhone: userInput }));
        addBotMessage(
          "Got it. How long have you had the number they've been contacting you at?",
          "phoneDuration"
        );
        break;

      case "phoneDuration":
        setLeadData((prev) => ({ ...prev, phoneDuration: userInput }));
        addBotMessage(
          "Thanks. What city, state, and county do you live in?",
          "location"
        );
        break;

      case "location":
        setLeadData((prev) => ({ ...prev, location: userInput }));
        addBotMessage(
          "Have you ever been a customer of this company? And do you have any idea why they might be contacting you?",
          "customerHistory"
        );
        break;

      case "customerHistory":
        setLeadData((prev) => ({ ...prev, customerHistory: userInput }));
        addBotMessage(
          "Understood. What's your best estimate for how many messages you received from this company?",
          "messageCount"
        );
        break;

      case "messageCount":
        setLeadData((prev) => ({ ...prev, messageCount: userInput }));
        addBotMessage(
          "Perfect — last few details so we can follow up. What's your name?",
          "name"
        );
        break;

      case "name":
        setLeadData((prev) => ({ ...prev, name: userInput }));
        addBotMessage(
          `Nice to meet you, ${userInput}! What's the best email address to reach you at?`,
          "email"
        );
        break;

      case "email":
        if (!validateEmail(userInput)) {
          addBotMessage(
            "Hmm, that doesn't look like a valid email. Could you double-check and try again?",
            "email"
          );
          return;
        }
        setLeadData((prev) => ({ ...prev, email: userInput }));
        addBotMessage(
          "Last thing before I check if you qualify: do you agree to be contacted by Call Cash about your claim — by phone, text, and email, including through automated or AI-assisted systems? Message and data rates may apply, and you can reply STOP at any time to opt out.",
          "consent"
        );
        break;

      default:
        break;
    }
  };

  const handleCallOrText = (value: string) => {
    if (isTyping) return;
    setMessages((prev) => [...prev, { role: "user", text: value }]);
    setLeadData((prev) => ({ ...prev, callOrText: value }));
    addBotMessage(
      "Thanks. What is the phone number of the company that sent you the spam messages? This is one of the most important details for us.",
      "companyPhone"
    );
  };

  const handleConsent = (consent: boolean) => {
    if (isTyping) return;
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: consent ? "Yes, I consent" : "No, I don't consent",
      },
    ]);

    const finalData: CallCashLeadData = {
      name: leadData.name || "",
      email: leadData.email || "",
      // We only collect one number from the lead — the one that received the
      // messages — so it doubles as their contact number.
      phone: leadData.phoneReceived || "",
      phoneReceived: leadData.phoneReceived || "",
      callOrText: leadData.callOrText || "",
      phoneDuration: leadData.phoneDuration || "",
      location: leadData.location || "",
      customerHistory: leadData.customerHistory || "",
      messageCount: leadData.messageCount || "",
      companyPhone: leadData.companyPhone || "",
      consent,
    };

    setLeadData(finalData);
    setStep("checking");

    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: `Thanks for sharing all of that, ${finalData.name}! Let me check whether you qualify...`,
        },
      ]);
      setIsTyping(false);

      const result = checkCallCashQualification(finalData);

      submitLead("/api/call-cash-leads", {
        ...finalData,
        qualified: result.qualified,
      });

      addBotResult(
        result.qualified
          ? "Good news — based on what you've shared, you qualify! A member of our team will reach out shortly to go over next steps."
          : "Thanks for your time. Based on what you've shared, you don't appear to qualify right now.",
        result
      );
    }, 1000);
  };

  const resetChat = () => {
    setMessages([]);
    setStep("greeting");
    setLeadData({});
    setInput("");
    setHasGreeted(false);
    setTimeout(() => {
      setHasGreeted(true);
      addBotMessage(GREETING, "phoneReceived");
    }, 300);
  };

  const placeholderFor = (s: Step) => {
    switch (s) {
      case "phoneReceived":
        return "(555) 123-4567";
      case "companyPhone":
        return "Company's number";
      case "phoneDuration":
        return "e.g. 5 years";
      case "location":
        return "City, State, County";
      case "customerHistory":
        return "Were you ever a customer?";
      case "messageCount":
        return "e.g. about 20";
      case "name":
        return "Type your name...";
      case "email":
        return "your@email.com";
      default:
        return "Type a message...";
    }
  };

  return (
    <>
      {/* Chat toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-green-600 to-green-500 shadow-lg shadow-green-500/25 transition-all hover:scale-105 hover:shadow-green-500/40 cursor-pointer"
        aria-label="Open chat"
      >
        {isOpen ? (
          <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-5 w-5 rounded-full bg-green-500" />
          </span>
        )}
      </button>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[550px] w-[400px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-black/10 animate-fade-in-up">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-gray-100 bg-gradient-to-r from-green-600 to-green-500 px-5 py-4">
            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white">
                C
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-green-500 bg-green-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-white">Callie</h3>
              <p className="text-xs text-green-100">Call Cash Assistant</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages flex-1 overflow-y-auto bg-gray-50 px-4 py-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex animate-fade-in-up ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-green-600 text-white rounded-br-md"
                      : "bg-white text-gray-700 rounded-bl-md shadow-sm border border-gray-100"
                  }`}
                >
                  {msg.text}
                  {msg.result && (
                    <div
                      className={`mt-3 rounded-xl border p-4 ${
                        msg.result.qualified
                          ? "border-green-200 bg-green-50"
                          : "border-gray-200 bg-gray-50"
                      }`}
                    >
                      <div
                        className={`text-lg font-bold ${
                          msg.result.qualified ? "text-green-700" : "text-gray-700"
                        }`}
                      >
                        {msg.result.qualified ? "\u2713 You Qualify" : "You Don\u2019t Qualify Right Now"}
                      </div>
                      <div className="mt-2 space-y-1">
                        {msg.result.reasons.map((r, ri) => (
                          <div
                            key={ri}
                            className={`flex items-start gap-1.5 text-xs ${
                              msg.result?.qualified ? "text-green-700" : "text-gray-600"
                            }`}
                          >
                            <span className="mt-0.5">{msg.result?.qualified ? "\u2713" : "\u2022"}</span>
                            <span>{r}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-700">
                        {msg.result.qualified
                          ? "This is a preliminary check based on what you told us, not legal advice or a guarantee of any outcome. Your claim will be reviewed in more detail."
                          : "If they keep contacting you, save the messages and chat with us again — more messages may change the result."}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start animate-fade-in-up">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm border border-gray-100">
                  <div className="typing-dot h-2 w-2 rounded-full bg-green-400" />
                  <div className="typing-dot h-2 w-2 rounded-full bg-green-400" />
                  <div className="typing-dot h-2 w-2 rounded-full bg-green-400" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="border-t border-gray-200 bg-white px-4 py-3">
            {step === "callOrText" ? (
              <div className="flex gap-2">
                {["Call", "Text", "Both"].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleCallOrText(option)}
                    className="flex-1 rounded-xl border border-gray-200 bg-gray-50 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-green-200 hover:bg-green-50 hover:text-green-700 cursor-pointer"
                  >
                    {option}
                  </button>
                ))}
              </div>
            ) : step === "consent" ? (
              <div className="flex gap-2">
                <button
                  onClick={() => handleConsent(true)}
                  className="flex-1 rounded-xl bg-green-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-500 cursor-pointer"
                >
                  Yes, I consent
                </button>
                <button
                  onClick={() => handleConsent(false)}
                  className="flex-1 rounded-xl border border-gray-200 bg-gray-50 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 cursor-pointer"
                >
                  No
                </button>
              </div>
            ) : step === "done" ? (
              <div className="flex flex-col gap-2">
                <a
                  href="tel:+19543200708"
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-500"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Us: (954) 320-0708
                </a>
                <button
                  onClick={resetChat}
                  className="rounded-xl border border-gray-200 py-2 text-xs text-gray-500 transition-colors hover:bg-gray-50 cursor-pointer"
                >
                  Start a new conversation
                </button>
              </div>
            ) : step === "checking" ? (
              <div className="py-2 text-center text-sm text-gray-400">
                Checking if you qualify...
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  type={step === "email" ? "email" : step === "phoneReceived" || step === "companyPhone" ? "tel" : "text"}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={placeholderFor(step)}
                  className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-green-400 focus:bg-white"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={isTyping || !input.trim()}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white transition-colors hover:bg-green-500 disabled:opacity-30 cursor-pointer"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
