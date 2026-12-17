"use client";

import { useState } from "react";
import CallCashChatbot from "@/components/CallCashChatbot";

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);

  const openChat = () => setChatOpen(true);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground grid-pattern">
      {/* Ambient glow effects */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-green-500/8 blur-3xl animate-glow" />
        <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-emerald-500/6 blur-3xl animate-glow" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-green-400/5 blur-3xl animate-glow" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border/50 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-header.png"
            alt="Call Cash"
            className="h-12 w-auto"
          />
          <div className="hidden items-center gap-8 md:flex">
            <a href="#how-it-works" className="text-sm text-gray-500 transition-colors hover:text-gray-900">
              How It Works
            </a>
            <a href="#benefits" className="text-sm text-gray-500 transition-colors hover:text-gray-900">
              Benefits
            </a>
            <a href="#faq" className="text-sm text-gray-500 transition-colors hover:text-gray-900">
              FAQ
            </a>
            <a href="tel:+19543200708" className="text-sm text-gray-500 transition-colors hover:text-gray-900">
              (954) 320-0708
            </a>
          </div>
          <button
            onClick={openChat}
            className="rounded-full bg-green-600 px-5 py-2 text-sm font-medium text-white transition-all hover:bg-green-500 hover:shadow-lg hover:shadow-green-600/25 cursor-pointer"
          >
            See If You Qualify
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-sm text-green-600">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Free 2-Minute Eligibility Check
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Getting Illegal{" "}
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Spam Texts or Robocalls?
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-500">
              The Telephone Consumer Protection Act (TCPA) protects you from
              unwanted marketing calls and texts. Answer a few quick questions
              with Callie and find out right away if you qualify for a claim.
              It&apos;s free, and there&apos;s no obligation.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={openChat}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-green-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-all hover:shadow-green-600/40 hover:brightness-110 cursor-pointer"
              >
                See If You Qualify
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <a
                href="tel:+19543200708"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 px-8 py-3.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us: (954) 320-0708
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex items-center gap-8">
              <div>
                <div className="text-2xl font-bold text-gray-900">2 min</div>
                <div className="text-xs text-gray-400">To Check</div>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div>
                <div className="text-2xl font-bold text-gray-900">Instant</div>
                <div className="text-xs text-gray-400">Answer</div>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div>
                <div className="text-2xl font-bold text-gray-900">$0</div>
                <div className="text-xs text-gray-400">Cost to Check</div>
              </div>
            </div>
          </div>

          {/* Hero visual — abstract card */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-green-100 to-emerald-100 blur-xl" />
              <div className="relative rounded-3xl border border-gray-200 bg-white/90 p-8 backdrop-blur-xl shadow-lg">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-700">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-400">TCPA Eligibility Check</div>
                    <div className="text-2xl font-bold text-gray-900">Do You Qualify?</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-2xl bg-gray-50 px-4 py-3">
                    <span className="text-sm text-gray-500">Time to Check</span>
                    <span className="text-sm font-semibold text-green-600">Under 2 Minutes</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-gray-50 px-4 py-3">
                    <span className="text-sm text-gray-500">Cost</span>
                    <span className="text-sm font-semibold text-green-600">Free</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-gray-50 px-4 py-3">
                    <span className="text-sm text-gray-500">Obligation</span>
                    <span className="text-sm font-semibold text-green-600">None</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-gray-50 px-4 py-3">
                    <span className="text-sm text-gray-500">Answer</span>
                    <span className="text-sm font-semibold text-green-600">Instant</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative z-10 border-t border-gray-100 bg-gray-50/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">
              Finding out if you have a TCPA claim is simple and takes just a couple of minutes.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Chat with Callie",
                description:
                  "Answer a few quick questions about the spam texts or calls you've been getting. It takes less than 2 minutes.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                ),
              },
              {
                step: "02",
                title: "Find Out If You Qualify",
                description:
                  "Callie tells you right away whether you appear to qualify for a TCPA claim based on your answers.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                ),
              },
              {
                step: "03",
                title: "We Follow Up",
                description:
                  "If you qualify, our team reaches out to go over your claim and next steps. There's no cost and no obligation.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-green-200 hover:shadow-md"
              >
                <div className="absolute -top-3 left-6 rounded-full bg-green-600 px-3 py-0.5 text-xs font-bold text-white">
                  {item.step}
                </div>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600 transition-colors group-hover:bg-green-100">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="relative z-10 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Why Choose Call Cash
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">
              Companies that ignore the TCPA can owe you for every illegal call or text. We help you find out where you stand.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Free to Check",
                description: "Checking whether you qualify costs nothing, and you're never obligated to move forward.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Know Your Rights",
                description: "The TCPA allows $500 to $1,500 in statutory damages per illegal call or text. Outcomes vary by case.",
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Instant Answer",
                description: "No waiting around. Callie tells you if you qualify as soon as you finish the chat.",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
              },
              {
                title: "Real Follow-Up",
                description: "If you qualify, a real person from our team contacts you to talk through next steps.",
                icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
              },
            ].map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-green-200 hover:shadow-md"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
                  <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={benefit.icon} />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative z-10 py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-12 space-y-4">
            {[
              {
                q: "What is the TCPA?",
                a: "The Telephone Consumer Protection Act is a federal law that restricts unwanted marketing calls, robocalls, and text messages. Companies that violate it may owe statutory damages of $500 to $1,500 per illegal call or text.",
              },
              {
                q: "How do I know if I qualify?",
                a: "Chat with Callie. She'll ask a few quick questions — like who contacted you and how many times — and tell you right away whether you appear to qualify.",
              },
              {
                q: "Does it cost anything?",
                a: "No. Checking whether you qualify is completely free, and there's no obligation to move forward.",
              },
              {
                q: "What happens if I qualify?",
                a: "A member of our team will reach out to go over your claim and the next steps.",
              },
              {
                q: "What if I don't qualify?",
                a: "That's okay. If the company keeps calling or texting you, save the messages and check again — more messages can change the result.",
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-gray-200 bg-white transition-colors open:border-green-200"
              >
                <summary className="flex cursor-pointer items-center justify-between px-6 py-4 text-sm font-medium text-gray-900">
                  {faq.q}
                  <svg className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="border-t border-gray-100 px-6 py-4 text-sm leading-relaxed text-gray-500">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 border-t border-gray-100 bg-gradient-to-b from-gray-50/50 to-white py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Tired of Spam Texts and Robocalls?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            Chat with Callie to find out if you qualify for a TCPA claim. It&apos;s fast, free, and comes with zero obligation.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={openChat}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-green-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-all hover:shadow-green-600/40 hover:brightness-110 cursor-pointer"
            >
              Chat with Callie
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <a
              href="tel:+19543200708"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-8 py-3.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (954) 320-0708
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-100 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <span className="text-sm font-semibold text-gray-900">Call Cash</span>
            <a href="tel:+19543200708" className="text-sm text-gray-500 hover:text-gray-700">(954) 320-0708</a>
            <div className="flex items-center gap-4">
              <a href="/terms" className="text-xs text-gray-500 hover:text-gray-900">Terms &amp; Conditions</a>
              <a href="/privacy" className="text-xs text-gray-500 hover:text-gray-900">Privacy Policy</a>
            </div>
            <p className="text-xs text-gray-400">
              &copy; {new Date().getFullYear()} Call Cash. All rights reserved. Call Cash is not a law firm and does not provide legal advice. Eligibility results are preliminary and do not guarantee any outcome.
            </p>
          </div>
        </div>
      </footer>

      {/* Chatbot */}
      <CallCashChatbot isOpen={chatOpen} setIsOpen={setChatOpen} />
    </div>
  );
}
