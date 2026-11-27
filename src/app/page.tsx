'use client';

import React, { useState } from 'react';
import TypingArena from '@/components/TypingArena';
import { MODULES, INITIAL_LESSONS, LessonData } from '@/lib/lessonsData';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Flame,
  Award,
  Layers,
  Sparkles,
  Keyboard,
  Info,
} from 'lucide-react';

export default function LessonsPage() {
  const [selectedLesson, setSelectedLesson] = useState<LessonData>(INITIAL_LESSONS[0]);
  const [activeModule, setActiveModule] = useState<number>(1);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const handleLessonComplete = () => {
    setCompletedLessons((prev) => new Set(prev).add(selectedLesson.id));
  };

  const handleNextLesson = () => {
    const currentIndex = INITIAL_LESSONS.findIndex((l) => l.id === selectedLesson.id);
    if (currentIndex >= 0 && currentIndex < INITIAL_LESSONS.length - 1) {
      const next = INITIAL_LESSONS[currentIndex + 1];
      setSelectedLesson(next);
      setActiveModule(next.moduleNumber);
    }
  };

  const moduleLessons = INITIAL_LESSONS.filter((l) => l.moduleNumber === activeModule);

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Hero Welcome Header */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 text-white shadow-xl">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold mb-3 border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>কোনো সফটওয়্যার ছাড়াই ব্রাউজারে স্বয়ংক্রিয় বিজয় ক্লাসিক টাইপিং</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-bengali tracking-tight leading-tight">
            বিজয় ক্লাসিক টাচ টাইপিং মাস্টারক্লাস
          </h1>
          <p className="mt-2 text-sm sm:text-base text-emerald-100/90 leading-relaxed font-bengali">
            হোম রো থেকে শুরু করে জটিল যুক্তবর্ণ ও সরকারি অফিস পরীক্ষার অনুচ্ছেদ ধাপে ধাপে আয়ত্ত করুন। সঠিক আঙুলের অবস্থান দেখে নিয়মিত চর্চায় গড়ে তুলুন অভাবনীয় টাইপিং স্পিড।
          </p>
        </div>

        {/* Quick Stats on the right */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-2">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            <Award className="w-8 h-8 text-amber-300" />
            <div>
              <span className="text-[11px] text-emerald-200">সম্পন্ন পাঠ</span>
              <p className="text-xl font-bold font-mono">
                {completedLessons.size} / {INITIAL_LESSONS.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Typing Arena */}
      <section className="scroll-mt-6">
        <TypingArena
          title={`${selectedLesson.titleBn} (${selectedLesson.title})`}
          targetText={selectedLesson.targetText}
          onComplete={handleLessonComplete}
          onNextLesson={handleNextLesson}
        />
      </section>

      {/* Structured Curriculum Browser (ধাপে ধাপে কোর্স) */}
      <section className="flex flex-col gap-6 pt-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-bengali">
              ধাপে ধাপে বিজয় ক্লাসিক পাঠ্যক্রম
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              ৫টি পূর্ণাঙ্গ মডিউলে সাজানো টাইপিং কোর্স
            </p>
          </div>
        </div>

        {/* Module Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {MODULES.map((mod) => {
            const isActive = activeModule === mod.number;
            return (
              <button
                key={mod.number}
                onClick={() => setActiveModule(mod.number)}
                className={`flex flex-col text-left p-3.5 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-500/50'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-emerald-200' : 'text-slate-400'}`}>
                    মডিউল {mod.number}
                  </span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                </div>
                <span className="font-bengali font-bold text-xs line-clamp-1">
                  {mod.titleBn.split(':')[1] || mod.titleBn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lessons in Selected Module */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {moduleLessons.map((lesson) => {
            const isSelected = selectedLesson.id === lesson.id;
            const isCompleted = completedLessons.has(lesson.id);

            return (
              <div
                key={lesson.id}
                onClick={() => {
                  setSelectedLesson(lesson);
                  window.scrollTo({ top: 380, behavior: 'smooth' });
                }}
                className={`group flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-500 ring-2 ring-emerald-500/30 shadow-md'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-400/80'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2.5 rounded-xl shrink-0 ${
                    isCompleted
                      ? 'bg-emerald-500 text-white'
                      : isSelected
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white font-bengali">
                        {lesson.titleBn}
                      </h3>
                      {isCompleted && (
                        <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-semibold px-1.5 py-0.5 rounded">
                          সম্পন্ন
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {lesson.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                        কী: {lesson.keyFocus}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 pt-1">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                    isSelected
                      ? 'bg-emerald-600 text-white'
                      : 'text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500/10'
                  }`}>
                    {isSelected ? 'চলমান' : 'শুরু করুন'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bijoy Layout Cheat Sheet & Quick Tips */}
      <section id="layout-guide" className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-bengali">
            বিজয় ক্লাসিক টাইপিং দ্রুত সহায়িকা (Quick Cheat Sheet)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
            <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
              ১. পূর্বে কার (Pre-base Kar)
            </span>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              বিজয় ক্লাসিকে ই-কার (d), এ-কার (c), ও-কার (x) অক্ষরের আগে চাপতে হয়। যেমন: <span className="font-mono font-bold text-emerald-600">d + j = কি</span>, <span className="font-mono font-bold text-emerald-600">c + j = কে</span>।
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
            <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
              ২. হসন্ত ও যুক্তবর্ণ (Hasanta 'g')
            </span>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              দুটি বর্ণের মাঝে হসন্ত (g) চাপুন। যেমন: <span className="font-mono font-bold text-emerald-600">j + g + Shift+N = ক্ষ</span>, <span className="font-mono font-bold text-emerald-600">u + g + Shift+I = জ্ঞ</span>।
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
            <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
              ৩. রেফ ও র-ফলা (Reph & Phala)
            </span>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              রেফ চাপতে অক্ষরের পূর্বে <span className="font-mono font-bold text-emerald-600">Shift + A</span> চাপুন। র-ফলা দিতে অক্ষরের পর <span className="font-mono font-bold text-emerald-600">z</span> চাপুন।
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
            <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
              ৪. পূর্ণ স্বরবর্ণ (Vowels)
            </span>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              হসন্ত (g) চেপে কার চাপলে স্বরবর্ণ তৈরি হয়: <span className="font-mono font-bold text-emerald-600">g + f = আ</span>, <span className="font-mono font-bold text-emerald-600">g + d = ই</span>, <span className="font-mono font-bold text-emerald-600">g + s = উ</span>, <span className="font-mono font-bold text-emerald-600">Shift + F = অ</span>।
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
