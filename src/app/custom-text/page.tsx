'use client';

import React, { useState } from 'react';
import TypingArena from '@/components/TypingArena';
import { FileEdit, Sparkles, Check, RotateCcw } from 'lucide-react';

const SAMPLE_TEXT = `গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধানের প্রস্তাবনায় ঘোষণা করা হইয়াছে যে, আমাদের রাষ্ট্রের অন্যতম মূল লক্ষ্য হইবে গণতান্ত্রিক পদ্ধতিতে এমন এক শোষণমুক্ত সমাজতান্ত্রিক সমাজের প্রতিষ্ঠা—যেখানে সকল নাগরিকের জন্য আইনের শাসন, মৌলিক মানবাধিকার এবং রাজনৈতিক, অর্থনৈতিক ও সামাজিক সাম্য, স্বাধীনতা ও সুবিচার নিশ্চিত হইবে।`;

export default function CustomTextPage() {
  const [inputText, setInputText] = useState(SAMPLE_TEXT);
  const [activeText, setActiveText] = useState(SAMPLE_TEXT);
  const [isTypingMode, setIsTypingMode] = useState(true);

  const handleApply = () => {
    if (!inputText.trim()) return;
    setActiveText(inputText.trim());
    setIsTypingMode(false);
    setTimeout(() => setIsTypingMode(true), 50);
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
          <FileEdit className="w-4 h-4" />
          <span>কাস্টম প্র্যাকটিস (Custom Practice)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bengali">
          নিজের পছন্দমতো যেকোনো বাংলা লেখা অনুশীলন করুন
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          যেকোনো বাংলা সংবাদ, সরকারি প্রজ্ঞাপন বা বইয়ের অনুচ্ছেদ নিচে পেস্ট করে বিজয় ক্লাসিক কীবোর্ডে টাইপ করার অভ্যাস করুন।
        </p>
      </div>

      {/* Input Box Accordion */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          অনুশীলনের বাংলা টেক্সট পেস্ট করুন:
        </label>
        <textarea
          rows={4}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="এখানে বাংলা অনুচ্ছেদ পেস্ট বা টাইপ করুন..."
          className="w-full p-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white font-bengali text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-y"
        />

        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-slate-400 font-mono">
            দৈর্ঘ্য: {inputText.length} অক্ষর ({inputText.trim().split(/\s+/).filter(Boolean).length} শব্দ)
          </span>
          <button
            onClick={handleApply}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-500/20 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>অনুশীলন শুরু করুন</span>
          </button>
        </div>
      </div>

      {/* Typing Arena with Custom Text */}
      {isTypingMode && (
        <TypingArena
          title="কাস্টম অনুচ্ছেদ অনুশীলন (Custom Practice)"
          targetText={activeText}
        />
      )}
    </div>
  );
}
