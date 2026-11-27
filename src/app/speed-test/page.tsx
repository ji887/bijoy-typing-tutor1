'use client';

import React, { useState } from 'react';
import TypingArena from '@/components/TypingArena';
import { SPEED_TEST_DURATIONS, PRACTICE_PARAGRAPHS } from '@/lib/lessonsData';
import { Timer, Award, FileText, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { TestResultData } from '@/components/TestResultModal';

export default function SpeedTestPage() {
  const [selectedDuration, setSelectedDuration] = useState(SPEED_TEST_DURATIONS[0]); // default 1 min
  const [selectedParagraph, setSelectedParagraph] = useState(PRACTICE_PARAGRAPHS[0]);
  const [testActive, setTestActive] = useState(true);

  const handleTestComplete = (result: TestResultData) => {
    // Save test result to localStorage history
    try {
      const history = JSON.parse(localStorage.getItem('bijoy_test_results') || '[]');
      history.unshift({
        ...result,
        completedAt: new Date().toISOString(),
      });
      localStorage.setItem('bijoy_test_results', JSON.stringify(history.slice(0, 30)));
    } catch {
      // Ignore
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Timer className="w-4 h-4" />
            <span>বিজয় টাইপিং স্পিড টেস্ট (গতি পরীক্ষা)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bengali">
            সরকারি ও দাপ্তরিক টাইপিং স্পিড পরীক্ষা
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            ১, ৩, ৫ ও ১০ মিনিটের মানসম্মত টাইমড টেস্ট। পরীক্ষা শেষে সনদ ডাউনলোড করুন।
          </p>
        </div>

        {/* Govt Exam Standard Badge */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>সরকারি মানদণ্ড: ৩০+ WPM (৯০% নির্ভুলতা)</span>
        </div>
      </div>

      {/* Preset Selectors: Duration & Paragraph */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Duration Preset Selector */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
            পরীক্ষার সময় নির্বাচন করুন:
          </span>
          <div className="grid grid-cols-2 gap-2">
            {SPEED_TEST_DURATIONS.map((dur) => {
              const isSelected = selectedDuration.id === dur.id;
              return (
                <button
                  key={dur.id}
                  onClick={() => {
                    setSelectedDuration(dur);
                    setTestActive(false);
                    setTimeout(() => setTestActive(true), 50);
                  }}
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{dur.label}</span>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <span className={`text-[10px] block mt-0.5 font-normal ${isSelected ? 'text-emerald-200' : 'text-slate-400'}`}>
                    কাউন্টডাউন: {dur.seconds} সেকেন্ড
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Paragraph Preset Selector */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
            অনুচ্ছেদ বিভাগ নির্বাচন করুন:
          </span>
          <div className="flex flex-col gap-2">
            {PRACTICE_PARAGRAPHS.map((p, idx) => {
              const isSelected = selectedParagraph.title === p.title;
              return (
                <button
                  key={`par-${idx}`}
                  onClick={() => {
                    setSelectedParagraph(p);
                    setTestActive(false);
                    setTimeout(() => setTestActive(true), 50);
                  }}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 font-bold text-emerald-800 dark:text-emerald-200'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bengali font-semibold">{p.title}</span>
                    <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {p.category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Speed Test Arena */}
      {testActive && (
        <TypingArena
          title={`${selectedParagraph.title} (${selectedDuration.label})`}
          targetText={selectedParagraph.text}
          durationSeconds={selectedDuration.seconds}
          onComplete={handleTestComplete}
        />
      )}
    </div>
  );
}
