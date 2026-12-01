import React from "react";
import { Check } from "lucide-react";

interface StepProgressProps {
  steps: string[];
  currentStep: number;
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
                  className={`h-px flex-1 ${
                    idx === 0
                      ? "bg-transparent"
                      : idx <= currentStep
                      ? "bg-[#2D5A3D]"
                      : "bg-[#E6E3DC] dark:bg-[#2A2D2A]"
                  }`}
                />
                <span
                  aria-current={isCurrent ? "step" : undefined}
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 tabular-nums transition-colors ${
                    isCompleted
                      ? "bg-[#2D5A3D] text-white"
                      : isCurrent
                      ? "bg-[#1C1F1D] text-white dark:bg-[#F3F4F1] dark:text-[#111211] ring-4 ring-[#EDF3EE] dark:ring-[#1C2A21]"
                      : "bg-[#EFECE6] dark:bg-[#232523] text-[#5F6560] dark:text-[#9CA39D]"
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : idx + 1}
                </span>
                <div
                  className={`h-px flex-1 ${
                    idx === steps.length - 1
                      ? "bg-transparent"
                      : idx < currentStep
                      ? "bg-[#2D5A3D]"
                      : "bg-[#E6E3DC] dark:bg-[#2A2D2A]"
                  }`}
                />
              </div>
              <span
                className={`mt-1.5 text-[11px] font-medium ${
                  isCurrent
                    ? "text-[#1C1F1D] dark:text-[#F3F4F1] font-semibold"
                    : "text-[#5F6560] dark:text-[#9CA39D]"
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
