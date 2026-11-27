'use client';

import React from 'react';
import { Award, CheckCircle2, ShieldCheck, Calendar, Zap, Target } from 'lucide-react';

interface CertificateProps {
  userName: string;
  wpm: number;
  accuracy: number;
  cpm: number;
  testTitle: string;
  dateStr?: string;
  certificateId?: string;
}

export default function Certificate({
  userName,
  wpm,
  accuracy,
  cpm,
  testTitle,
  dateStr = new Date().toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' }),
  certificateId = `BTT-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
}: CertificateProps) {
  // Determine skill tier rating
  let rankBn = 'বিজয় টাইপিস্ট (প্রাথমিক)';
  let rankColor = 'text-blue-600';
  if (wpm >= 40 && accuracy >= 95) {
    rankBn = 'দক্ষ সরকারি টাইপিস্ট (মাস্টার)';
    rankColor = 'text-emerald-600';
  } else if (wpm >= 25 && accuracy >= 90) {
    rankBn = 'অভিজ্ঞ বিজয় টাইপিস্ট (স্ট্যান্ডার্ড)';
    rankColor = 'text-teal-600';
  }

  return (
    <div
      id="certificate-print-area"
      className="relative w-full max-w-3xl mx-auto p-8 rounded-3xl bg-white text-slate-900 border-8 border-double border-emerald-700/60 shadow-2xl overflow-hidden font-bengali"
    >
      {/* Decorative Guilloche Border Corners */}
      <div className="absolute top-2 left-2 w-16 h-16 border-t-4 border-l-4 border-emerald-600 rounded-tl-xl pointer-events-none" />
      <div className="absolute top-2 right-2 w-16 h-16 border-t-4 border-r-4 border-emerald-600 rounded-tr-xl pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-16 h-16 border-b-4 border-l-4 border-emerald-600 rounded-bl-xl pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-16 h-16 border-b-4 border-r-4 border-emerald-600 rounded-br-xl pointer-events-none" />

      {/* Watermark Logo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <span className="text-[300px] font-bold">বিজয়</span>
      </div>

      <div className="relative z-10 text-center flex flex-col items-center">
        {/* Certificate Emblem */}
        <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-600 flex items-center justify-center mb-3 text-emerald-700 shadow-md">
          <Award className="w-9 h-9" />
        </div>

        <span className="text-xs uppercase tracking-widest text-emerald-700 font-bold px-3 py-1 bg-emerald-100/60 rounded-full mb-1">
          সার্টিফিকেট অব কমপ্লিশন (Certificate of Achievement)
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1 mb-1">
          বিজয় ক্লাসিক টাইপিং দক্ষতা সনদ
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          ইন-ব্রাউজার বিজয় ক্লাসিক কিবোর্ড স্পিড টেস্ট ও নির্ভুলতা যাচাইকরণ
        </p>

        <p className="text-sm text-slate-600 italic mb-2">এই মর্মে প্রত্যয়ন করা যাচ্ছে যে,</p>
        
        {/* User Name */}
        <div className="border-b-2 border-emerald-600 px-8 py-1 mb-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 underline decoration-emerald-500/30">
            {userName || 'সম্মানিত শিক্ষার্থী'}
          </h2>
        </div>

        <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed mb-6">
          সফলতার সাথে <span className="font-semibold text-slate-900">"{testTitle}"</span> পরীক্ষায় অংশগ্রহণ করে বিজয় ক্লাসিক কীবোর্ড লেআউটে সন্তোষজনক গতি এবং উচ্চ নির্ভুলতা প্রদর্শন করেছেন।
        </p>

        {/* Score Badges Grid */}
        <div className="grid grid-cols-3 gap-4 w-full max-w-lg mb-8">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              টাইপিং গতি
            </span>
            <p className="text-2xl font-black text-emerald-700 mt-1">{Math.round(wpm)}</p>
            <span className="text-[10px] text-slate-400">শব্দ / মিনিট (WPM)</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <Target className="w-3.5 h-3.5 text-emerald-500" />
              নির্ভুলতা
            </span>
            <p className="text-2xl font-black text-teal-700 mt-1">{accuracy.toFixed(1)}%</p>
            <span className="text-[10px] text-slate-400">Accuracy</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
              অক্ষর গতি
            </span>
            <p className="text-2xl font-black text-blue-700 mt-1">{Math.round(cpm)}</p>
            <span className="text-[10px] text-slate-400">CPM</span>
          </div>
        </div>

        {/* Skill Tier Rating */}
        <div className="mb-6">
          <span className="text-xs text-slate-500">অর্জিত মূল্যায়ন মান:</span>
          <p className={`text-base font-bold ${rankColor} mt-0.5`}>
            ★ {rankBn} ★
          </p>
        </div>

        {/* Signature & Date Footer */}
        <div className="w-full flex items-end justify-between pt-6 border-t border-slate-200 text-xs text-slate-500">
          <div className="text-left">
            <div className="flex items-center gap-1 mb-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>ইস্যুর তারিখ: {dateStr}</span>
            </div>
            <p className="font-mono text-[10px] text-slate-400">সনদ আইডি: {certificateId}</p>
          </div>

          <div className="text-center">
            <div className="w-36 border-b border-slate-400 pb-1 mb-1">
              <span className="font-serif italic font-bold text-slate-800 text-sm">Bijoy Classic</span>
            </div>
            <span>পরীক্ষা নিয়ন্ত্রক ও সত্যায়ন</span>
          </div>
        </div>
      </div>
    </div>
  );
}
