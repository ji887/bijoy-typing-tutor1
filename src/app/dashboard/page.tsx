'use client';

import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Flame,
  Award,
  Zap,
  Target,
  Clock,
  Calendar,
  CheckCircle2,
  TrendingUp,
  FileText,
  User,
  ShieldCheck,
} from 'lucide-react';
import Certificate from '@/components/Certificate';

interface SavedResult {
  wpm: number;
  cpm: number;
  accuracy: number;
  timeSeconds: number;
  mistakesCount: number;
  testTitle: string;
  completedAt: string;
}

export default function DashboardPage() {
  const [results, setResults] = useState<SavedResult[]>([]);
  const [streakDays, setStreakDays] = useState<number>(3);
  const [userName, setUserName] = useState<string>('মুহাম্মদ জুবায়ের');
  const [selectedCert, setSelectedCert] = useState<SavedResult | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bijoy_test_results');
      if (saved) {
        setResults(JSON.parse(saved));
      } else {
        // Initial sample data for demonstration
        const sample: SavedResult[] = [
          {
            wpm: 34,
            cpm: 170,
            accuracy: 94.5,
            timeSeconds: 60,
            mistakesCount: 3,
            testTitle: '১ মিনিট স্পিড টেস্ট (Quick Test)',
            completedAt: new Date(Date.now() - 3600000).toISOString(),
          },
          {
            wpm: 28,
            cpm: 140,
            accuracy: 91.0,
            timeSeconds: 180,
            mistakesCount: 7,
            testTitle: 'আমাদের প্রিয় মাতৃভাষা (মডিউল ৫)',
            completedAt: new Date(Date.now() - 86400000).toISOString(),
          },
        ];
        setResults(sample);
      }
    } catch {
      // Ignore
    }
  }, []);

  const avgWpm = results.length > 0 ? Math.round(results.reduce((acc, r) => acc + r.wpm, 0) / results.length) : 0;
  const avgAccuracy = results.length > 0 ? (results.reduce((acc, r) => acc + r.accuracy, 0) / results.length).toFixed(1) : '100';
  const totalTests = results.length;

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* User Profile & Streak Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl font-bold font-bengali">
            {userName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold font-bengali">{userName}</h1>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-300/30">
                সক্রিয় শিক্ষার্থী
              </span>
            </div>
            <p className="text-xs text-emerald-100/90 mt-1">
              বিজয় ক্লাসিক টাচ টাইপিং নিয়মিত প্রশিক্ষণার্থী
            </p>
          </div>
        </div>

        {/* Daily Streak Badge */}
        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] text-emerald-200 uppercase font-semibold">দৈনিক স্ট্রিক</span>
            <p className="text-xl font-black font-mono">{streakDays} দিন চলমান</p>
          </div>
        </div>
      </div>

      {/* Aggregate Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">গড় টাইপিং গতি</span>
            <Zap className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono">{avgWpm}</p>
          <span className="text-[11px] text-slate-400 mt-1 block">WPM (শব্দ প্রতি মিনিট)</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">গড় নির্ভুলতা</span>
            <Target className="w-4 h-4 text-teal-500" />
          </div>
          <p className="text-3xl font-black text-teal-600 dark:text-teal-400 font-mono">{avgAccuracy}%</p>
          <span className="text-[11px] text-slate-400 mt-1 block">Accuracy রেটিং</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">মোট পরীক্ষা সম্পন্ন</span>
            <CheckCircle2 className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono">{totalTests}</p>
          <span className="text-[11px] text-slate-400 mt-1 block">টাইমড ও পাঠ পরীক্ষা</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">সরকারি পরীক্ষার প্রস্তুতি</span>
            <ShieldCheck className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-amber-600 dark:text-amber-400 font-bengali">
            {avgWpm >= 30 ? 'উত্তীর্ণ যোগ্য' : 'অগ্রসরমান'}
          </p>
          <span className="text-[11px] text-slate-400 mt-1 block">লক্ষ্য: ৩০ WPM, ৯০% Accuracy</span>
        </div>
      </div>

      {/* Test History Log Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white font-bengali mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-emerald-500" />
          <span>সাম্প্রতিক পরীক্ষার ইতিহাস ও সনদ</span>
        </h2>

        {results.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-sm">
            এখনো কোনো পরীক্ষা সম্পন্ন হয়নি। পাঠ বা স্পিড টেস্ট শুরু করুন!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-semibold">
                <tr>
                  <th className="py-3 px-4">পরীক্ষার শিরোনাম</th>
                  <th className="py-3 px-4">WPM</th>
                  <th className="py-3 px-4">CPM</th>
                  <th className="py-3 px-4">নির্ভুলতা</th>
                  <th className="py-3 px-4">তারিখ</th>
                  <th className="py-3 px-4 text-right">সনদপত্র</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {results.map((r, idx) => (
                  <tr key={`res-${idx}`} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200 font-bengali">
                      {r.testTitle}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                      {r.wpm}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-300">
                      {r.cpm}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-teal-600 dark:text-teal-400 font-mono">
                      {r.accuracy.toFixed(1)}%
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(r.completedAt).toLocaleDateString('bn-BD')}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedCert(r)}
                        className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold hover:bg-emerald-500/20 transition-colors"
                      >
                        সনদ দেখুন
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-slate-400 font-semibold">সনদপত্র প্রিভিউ</span>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-xs px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
              >
                বন্ধ করুন
              </button>
            </div>
            <Certificate
              userName={userName}
              wpm={selectedCert.wpm}
              accuracy={selectedCert.accuracy}
              cpm={selectedCert.cpm}
              testTitle={selectedCert.testTitle}
            />
          </div>
        </div>
      )}
    </div>
  );
}
