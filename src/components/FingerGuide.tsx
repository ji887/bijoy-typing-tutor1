'use client';

import React from 'react';
import { FingerPlacement, FINGER_NAMES } from '@/lib/bijoyEngine';
import { FINGER_COLORS } from '@/lib/keyboardLayout';

interface FingerGuideProps {
  activeFinger?: FingerPlacement;
  requiresShift?: boolean;
}

export default function FingerGuide({ activeFinger = 'right_index', requiresShift = false }: FingerGuideProps) {
  const fingerInfo = FINGER_NAMES[activeFinger];

  const leftFingers: { id: FingerPlacement; label: string; height: string }[] = [
    { id: 'left_pinky', label: 'কনিষ্ঠা', height: 'h-10' },
    { id: 'left_ring', label: 'অনামিকা', height: 'h-14' },
    { id: 'left_middle', label: 'মধ্যমা', height: 'h-16' },
    { id: 'left_index', label: 'তর্জনী', height: 'h-13' },
    { id: 'thumb', label: 'বৃদ্ধাঙ্গুলি', height: 'h-8' },
  ];

  const rightFingers: { id: FingerPlacement; label: string; height: string }[] = [
    { id: 'thumb', label: 'বৃদ্ধাঙ্গুলি', height: 'h-8' },
    { id: 'right_index', label: 'তর্জনী', height: 'h-13' },
    { id: 'right_middle', label: 'মধ্যমা', height: 'h-16' },
    { id: 'right_ring', label: 'অনামিকা', height: 'h-14' },
    { id: 'right_pinky', label: 'কনিষ্ঠা', height: 'h-10' },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 transition-all text-xs">
      {/* Active Finger Notification Badge */}
      <div className="flex items-center gap-2.5">
        <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              নির্দেশিত আঙুল:
            </span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
              {fingerInfo.bn} ({fingerInfo.en})
            </span>
          </div>
          {requiresShift && (
            <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-0.5">
              ⚠️ শিফট চাপতে বাম কনিষ্ঠা (Shift) ব্যবহার করুন।
            </p>
          )}
        </div>
      </div>

      {/* Visual Mini Hand Graphic */}
      <div className="flex items-end gap-6 select-none">
        {/* Left Hand */}
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 mb-1">বাম হাত</span>
          <div className="flex items-end gap-1.5 p-1 rounded-lg bg-slate-200/60 dark:bg-slate-900/60">
            {leftFingers.map((f, idx) => {
              const isActive = activeFinger === f.id || (requiresShift && f.id === 'left_pinky');
              return (
                <div
                  key={`left-${f.id}-${idx}`}
                  title={`বাম হাত: ${f.label}`}
                  className={`w-3 ${f.height} rounded-t-full transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-500 ring-2 ring-emerald-400 scale-110 shadow-md shadow-emerald-500/40'
                      : 'bg-slate-300 dark:bg-slate-700 opacity-60'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Right Hand */}
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 mb-1">ডান হাত</span>
          <div className="flex items-end gap-1.5 p-1 rounded-lg bg-slate-200/60 dark:bg-slate-900/60">
            {rightFingers.map((f, idx) => {
              const isActive = activeFinger === f.id;
              return (
                <div
                  key={`right-${f.id}-${idx}`}
                  title={`ডান হাত: ${f.label}`}
                  className={`w-3 ${f.height} rounded-t-full transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-500 ring-2 ring-emerald-400 scale-110 shadow-md shadow-emerald-500/40'
                      : 'bg-slate-300 dark:bg-slate-700 opacity-60'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
