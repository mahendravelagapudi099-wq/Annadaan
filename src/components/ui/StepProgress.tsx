import React from "react";
import { Check } from "lucide-react";

interface StepProgressProps {
  steps: string[];
  currentStep: number; // 0-indexed
}

export function StepProgress({ steps, currentStep }: StepProgressProps) {
  return (
    <nav aria-label="Progress" className="w-full py-2">
      <ol className="flex items-center justify-between gap-2">
        {steps.map((label, idx) => {
          const isCompleted = idx < currentStep;
          const isCurrent = idx === currentStep;
          return (
            <li key={label} className="flex-1 flex flex-col items-center text-center">
              <div className="flex items-center w-full">
                <div
                  className={`h-0.5 flex-1 ${
                    idx === 0
                      ? "bg-transparent"
                      : idx <= currentStep
                      ? "bg-[#2E7D32]"
                      : "bg-[#E5E7EB] dark:bg-gray-700"
                  }`}
                />
                <span
                  aria-current={isCurrent ? "step" : undefined}
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                    isCompleted
                      ? "bg-[#2E7D32] text-white"
                      : isCurrent
                      ? "bg-[#F59E0B] text-white ring-4 ring-[#FEF3C7] dark:ring-amber-900/40"
                      : "bg-[#E5E7EB] dark:bg-gray-800 text-[#6B7280]"
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : idx + 1}
                </span>
                <div
                  className={`h-0.5 flex-1 ${
                    idx === steps.length - 1
                      ? "bg-transparent"
                      : idx < currentStep
                      ? "bg-[#2E7D32]"
                      : "bg-[#E5E7EB] dark:bg-gray-700"
                  }`}
                />
              </div>
              <span
                className={`mt-1.5 text-[11px] font-medium ${
                  isCurrent
                    ? "text-[#1F2937] dark:text-white font-semibold"
                    : "text-[#6B7280] dark:text-gray-400"
                }`}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
