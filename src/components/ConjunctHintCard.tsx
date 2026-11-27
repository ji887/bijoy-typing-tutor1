'use client';

import React from 'react';
import { CONJUNCT_EXPLANATIONS, STANDALONE_VOWEL_KEY_SEQS } from '@/lib/bijoyEngine';
import { Sparkles, BookOpen } from 'lucide-react';

interface ConjunctHintCardProps {
  currentChar: string;
}

export default function ConjunctHintCard({ currentChar }: ConjunctHintCardProps) {
  const explanation = CONJUNCT_EXPLANATIONS[currentChar];

  if (!explanation) return null;

  const isVowel = Boolean(STANDALONE_VOWEL_KEY_SEQS[currentChar]);

  return (
    <div className="my-2 p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-emerald-950/40 border-2 border-emerald-300/80 dark:border-emerald-700/60 shadow-md animate-fadeIn">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
          {isVowel ? <BookOpen className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-2xl font-black font-bengali text-emerald-700 dark:text-emerald-300">
              {currentChar}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">
              {isVowel ? 'স্বরবর্ণ নির্দেশিকা' : 'যুক্তবর্ণ নির্দেশিকা'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mt-1.5">
            <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-emerald-200 dark:border-emerald-800/60">
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">বর্ণ গঠন / সূত্র:</span>
              <p className="font-extrabold text-slate-800 dark:text-slate-100 font-bengali text-sm mt-0.5">
                {explanation.formula}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-emerald-200 dark:border-emerald-800/60">
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">বিজয় কীবোর্ড বোতাম:</span>
              <p className="font-black text-emerald-600 dark:text-emerald-400 text-sm mt-0.5 font-mono">
                {explanation.keys}
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-200 font-medium mt-2 flex items-center gap-1.5">
            <span className="text-amber-500">💡</span>
            <span>{explanation.tip}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
