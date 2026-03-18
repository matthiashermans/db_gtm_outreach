"use client";

import { useSession } from "next-auth/react";
import { useOutreachStore } from "@/hooks/use-outreach-store";
import { AuthButton } from "@/components/auth-button";
import { PasteStep } from "@/components/paste-step";
import { TemplatesStep } from "@/components/templates-step";
import { PreviewSendStep } from "@/components/preview-send-step";

const STEPS = ["Paste Data", "Edit Templates", "Preview & Send"];

export default function Home() {
  const { data: session } = useSession();
  const { step } = useOutreachStore();

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-xl font-semibold text-white">GTM Outreach</h1>
        <AuthButton />
      </div>

      {!session ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold text-white mb-3">
            Sign in to get started
          </h2>
          <p className="text-gray-400 mb-6">
            Connect your Google account to send personalized outreach emails.
          </p>
          <AuthButton />
        </div>
      ) : (
        <>
          {/* Stepper */}
          <div className="flex items-center gap-4 mb-8">
            {STEPS.map((label, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    i === step
                      ? "bg-blue-600 text-white"
                      : i < step
                      ? "bg-green-600 text-white"
                      : "bg-gray-800 text-gray-500"
                  }`}
                >
                  {i < step ? "✓" : i + 1}
                </div>
                <span
                  className={`text-sm ${
                    i === step ? "text-white font-medium" : "text-gray-500"
                  }`}
                >
                  {label}
                </span>
                {i < STEPS.length - 1 && (
                  <div className="w-12 h-px bg-gray-700 mx-2" />
                )}
              </div>
            ))}
          </div>

          {/* Step content */}
          {step === 0 && <PasteStep />}
          {step === 1 && <TemplatesStep />}
          {step === 2 && <PreviewSendStep />}
        </>
      )}
    </div>
  );
}
