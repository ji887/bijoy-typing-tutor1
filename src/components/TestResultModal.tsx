'use client';

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Trophy,
  RotateCcw,
  ArrowRight,
  Download,
  Printer,
  Sparkles,
  AlertTriangle,
  X,
  Target,
  Zap,
} from 'lucide-react';
import Certificate from './Certificate';

export interface TestResultData {
  wpm: number;
  cpm: number;
  accuracy: number;
  timeSeconds: number;
  mistakesCount: number;
  missedKeys: Record<string, number>;
  testTitle: string;
}

interface TestResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestart: () => void;
  onNext?: () => void;
  result: TestResultData;
  userName?: string;
}

export default function TestResultModal({
  isOpen,
  onClose,
  onRestart,
  onNext,
  result,
  userName = 'বাংলা টাইপিস্ট',
}: TestResultModalProps) {
  const [showCertificate, setShowCertificate] = useState(false);
  const [inputName, setInputName] = useState(userName);

  useEffect(() => {
    if (isOpen) {
      // Fire celebration confetti if accuracy is good!
      if (result.accuracy >= 85) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#059669', '#34d399', '#f59e0b'],
        });
      }
    }
  }, [isOpen, result.accuracy]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const missedKeysArray = Object.entries(result.missedKeys)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 my-8 text-slate-900 dark:text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!showCertificate ? (
          <div>
            {/* Header Badge */}
            <div className="text-center mb-6">
              <div className="inline-flex p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-3 shadow-inner">
                <Trophy className="w-10 h-10 animate-bounce" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-bengali tracking-tight">
                অভিনন্দন! অনুশীলন সম্পন্ন হয়েছে
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {result.testTitle}
              </p>
            </div>

            {/* Score Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/50 text-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">শব্দ/মিনিট</span>
                <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                  {Math.round(result.wpm)}
                </p>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold uppercase">
                  WPM
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-800/50 text-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">নির্ভুলতা</span>
                <p className="text-3xl font-black text-teal-600 dark:text-teal-400 mt-1">
                  {result.accuracy.toFixed(1)}%
                </p>
                <span className="text-[10px] text-teal-700 dark:text-teal-300 font-semibold uppercase">
                  Accuracy
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/50 text-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">অক্ষর/মিনিট</span>
                <p className="text-3xl font-black text-blue-600 dark:text-blue-400 mt-1">
                  {Math.round(result.cpm)}
                </p>
                <span className="text-[10px] text-blue-700 dark:text-blue-300 font-semibold uppercase">
                  CPM
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/50 text-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">মোট ভুল</span>
                <p className="text-3xl font-black text-amber-600 dark:text-amber-400 mt-1">
                  {result.mistakesCount}
                </p>
                <span className="text-[10px] text-amber-700 dark:text-amber-300 font-semibold uppercase">
                  ভুল কী
                </span>
              </div>
            </div>

            {/* Error Heatmap / Missed Keys Breakdown */}
            {missedKeysArray.length > 0 && (
              <div className="mb-6 p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/40">
                <div className="flex items-center gap-2 mb-2 text-rose-700 dark:text-rose-400 font-semibold text-xs">
                  <AlertTriangle className="w-4 h-4" />
                  <span>যেসব কী-তে সবচেয়ে বেশি ভুল হয়েছে (Missed Key Analysis):</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {missedKeysArray.map(([char, count]) => (
                    <span
                      key={char}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-rose-300 dark:border-rose-800 text-xs font-bold text-rose-600 dark:text-rose-300 flex items-center gap-1.5 shadow-sm"
                    >
                      <span className="font-bengali text-sm">{char === ' ' ? 'স্পেস' : char}</span>
                      <span className="text-[10px] bg-rose-100 dark:bg-rose-900 px-1.5 rounded-full">
                        {count} বার
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Certificate Generation Trigger Section */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-left w-full sm:w-auto">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  অর্জন সনদপত্র (Completion Certificate)
                </span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  আপনার নামের সাথে আনুষ্ঠানিক বাংলা টাইপিং সনদ ডাউনলোড বা প্রিন্ট করুন।
                </p>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  placeholder="আপনার পূর্ণ নাম লিখুন"
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-xs flex-1 sm:w-44 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  onClick={() => setShowCertificate(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs whitespace-nowrap shadow-sm transition-colors"
                >
                  সনদ দেখুন
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={onRestart}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>পুনরায় পরীক্ষা দিন</span>
              </button>

              {onNext && (
                <button
                  onClick={onNext}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-500/20 transition-all hover:translate-x-0.5"
                >
                  <span>পরবর্তী পাঠে যান</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Certificate Preview and Print Mode */
          <div className="flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-4">
              <button
                onClick={() => setShowCertificate(false)}
                className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
              >
                ← ফলাফলে ফিরে যান
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>প্রিন্ট / PDF সেভ করুন</span>
              </button>
            </div>

            <div className="w-full overflow-x-auto pb-4">
              <Certificate
                userName={inputName}
                wpm={result.wpm}
                accuracy={result.accuracy}
                cpm={result.cpm}
                testTitle={result.testTitle}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
