'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Plus,
  Trash2,
  Edit3,
  BookOpen,
  FileText,
  Users,
  CheckCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import { INITIAL_LESSONS, PRACTICE_PARAGRAPHS, LessonData } from '@/lib/lessonsData';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'lessons' | 'paragraphs' | 'users'>('lessons');
  const [lessonsList, setLessonsList] = useState<LessonData[]>(INITIAL_LESSONS);
  const [paragraphsList, setParagraphsList] = useState(PRACTICE_PARAGRAPHS);

  // Users sample state with activate / pending toggle
  const [usersList, setUsersList] = useState([
    { id: 'usr-1', name: 'মুহাম্মদ জুবায়ের', email: 'jobayer@example.com', role: 'admin', status: 'active', joined: '২০২৪-১১-১৫' },
    { id: 'usr-2', name: 'আহমেদ হাসান', email: 'hasan@example.com', role: 'user', status: 'active', joined: '২০২৪-১১-২০' },
    { id: 'usr-3', name: 'ফারহানা ইয়াসমিন', email: 'farhana@example.com', role: 'user', status: 'pending', joined: '২০২৪-১১-২৬' },
  ]);

  // Form states for adding lesson
  const [newLessonTitleBn, setNewLessonTitleBn] = useState('');
  const [newLessonTargetText, setNewLessonTargetText] = useState('');
  const [newLessonModule, setNewLessonModule] = useState(1);
  const [newLessonKeyFocus, setNewLessonKeyFocus] = useState('j, k, l');

  // Form states for adding paragraph
  const [newParaTitle, setNewParaTitle] = useState('');
  const [newParaCategory, setNewParaCategory] = useState('government');
  const [newParaText, setNewParaText] = useState('');

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLessonTitleBn || !newLessonTargetText) return;

    const newLesson: LessonData = {
      id: `lesson-${newLessonModule}-${Date.now()}`,
      moduleNumber: Number(newLessonModule),
      orderIndex: lessonsList.length + 1,
      title: newLessonTitleBn,
      titleBn: newLessonTitleBn,
      difficulty: 'intermediate',
      description: 'নতুন যুক্ত হওয়া বিজয় ক্লাসিক অনুশীলন পাঠ।',
      keyFocus: newLessonKeyFocus,
      targetText: newLessonTargetText,
    };

    setLessonsList([newLesson, ...lessonsList]);
    setNewLessonTitleBn('');
    setNewLessonTargetText('');
    alert('নতুন পাঠ সফলভাবে যুক্ত হয়েছে!');
  };

  const handleDeleteLesson = (id: string) => {
    if (confirm('আপনি কি এই পাঠটি মুছে ফেলতে চান?')) {
      setLessonsList(lessonsList.filter((l) => l.id !== id));
    }
  };

  const handleAddParagraph = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newParaTitle || !newParaText) return;

    setParagraphsList([
      {
        title: newParaTitle,
        category: newParaCategory,
        text: newParaText,
      },
      ...paragraphsList,
    ]);
    setNewParaTitle('');
    setNewParaText('');
    alert('নতুন অনুচ্ছেদ সফলভাবে যুক্ত হয়েছে!');
  };

  const toggleUserStatus = (id: string) => {
    setUsersList(
      usersList.map((u) =>
        u.id === id ? { ...u, status: u.status === 'active' ? 'pending' : 'active' } : u
      )
    );
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>অ্যাডমিন কন্ট্রোল প্যানেল (Control Panel)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bengali">
            পাঠ, অনুচ্ছেদ ও ইউজার ম্যানেজমেন্ট
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            নতুন বিজয় পাঠমালা যুক্ত করুন, স্পিড টেস্টের অনুচ্ছেদ সম্পাদনা ও শিক্ষার্থীদের অনুমোদন করুন।
          </p>
        </div>

        {/* Tab Switchers */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('lessons')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'lessons'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>পাঠসমূহ ({lessonsList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('paragraphs')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'paragraphs'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>অনুচ্ছেদ ({paragraphsList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'users'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>ব্যবহারকারী ({usersList.length})</span>
          </button>
        </div>
      </div>

      {/* LESSONS CRUD TAB */}
      {activeTab === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add New Lesson Form */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm h-fit">
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-bengali mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-500" />
              <span>নতুন বিজয় পাঠ যোগ করুন</span>
            </h2>

            <form onSubmit={handleAddLesson} className="flex flex-col gap-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  পাঠের শিরোনাম (বাংলা):
                </label>
                <input
                  type="text"
                  required
                  value={newLessonTitleBn}
                  onChange={(e) => setNewLessonTitleBn(e.target.value)}
                  placeholder="যেমন: হোম রো ক ও ত অনুশীলন"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    মডিউল নম্বর:
                  </label>
                  <select
                    value={newLessonModule}
                    onChange={(e) => setNewLessonModule(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value={1}>মডিউল ১ (হোম রো)</option>
                    <option value={2}>মডিউল ২ (কার ও স্বরবর্ণ)</option>
                    <option value={3}>মডিউল ৩ (যুক্তবর্ণ)</option>
                    <option value={4}>মডিউল ৪ (সংখ্যা ও চিহ্ন)</option>
                    <option value={5}>মডিউল ৫ (দাপ্তরিক অনুচ্ছেদ)</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    ফোকাস কী:
                  </label>
                  <input
                    type="text"
                    value={newLessonKeyFocus}
                    onChange={(e) => setNewLessonKeyFocus(e.target.value)}
                    placeholder="j, k, Shift+N"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  অনুশীলনের বাংলা টেক্সট (Target Text):
                </label>
                <textarea
                  rows={4}
                  required
                  value={newLessonTargetText}
                  onChange={(e) => setNewLessonTargetText(e.target.value)}
                  placeholder="যে বাংলা লেখাটি শিক্ষার্থী টাইপ করবে..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bengali text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all mt-1"
              >
                পাঠ সংরক্ষণ করুন
              </button>
            </form>
          </div>

          {/* Existing Lessons List Table */}
          <div className="lg:col-span-2 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-bengali mb-4">
              বিদ্যমান পাঠ তালিকা ({lessonsList.length}টি)
            </h2>

            <div className="overflow-y-auto max-h-[500px] flex flex-col gap-2.5 pr-1">
              {lessonsList.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs hover:border-emerald-500/50 transition-colors"
                >
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                        মডিউল {lesson.moduleNumber}
                      </span>
                      <h3 className="font-bold text-slate-800 dark:text-slate-200 font-bengali text-sm">
                        {lesson.titleBn}
                      </h3>
                    </div>
                    <p className="font-bengali text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {lesson.targetText}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteLesson(lesson.id)}
                    className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title="পাঠ মুছুন"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PARAGRAPHS TAB */}
      {activeTab === 'paragraphs' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Paragraph Form */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm h-fit">
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-bengali mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-500" />
              <span>নতুন স্পিড টেস্ট অনুচ্ছেদ যোগ</span>
            </h2>

            <form onSubmit={handleAddParagraph} className="flex flex-col gap-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  শিরোনাম:
                </label>
                <input
                  type="text"
                  required
                  value={newParaTitle}
                  onChange={(e) => setNewParaTitle(e.target.value)}
                  placeholder="যেমন: স্মার্ট বাংলাদেশ ও প্রযুক্তি"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  বিভাগ:
                </label>
                <select
                  value={newParaCategory}
                  onChange={(e) => setNewParaCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="government">সরকারি অফিস আদেশ (Government)</option>
                  <option value="editorial">সম্পাদকীয় / নিবন্ধ (Editorial)</option>
                  <option value="literature">সাহিত্যিক গদ্য (Literature)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  পূর্ণ অনুচ্ছেদ:
                </label>
                <textarea
                  rows={5}
                  required
                  value={newParaText}
                  onChange={(e) => setNewParaText(e.target.value)}
                  placeholder="বাংলা অনুচ্ছেদ লিখুন..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bengali text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all mt-1"
              >
                অনুচ্ছেদ সংরক্ষণ করুন
              </button>
            </form>
          </div>

          {/* Existing Paragraphs */}
          <div className="lg:col-span-2 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-bengali mb-4">
              বিদ্যমান অনুচ্ছেদ তালিকা
            </h2>

            <div className="flex flex-col gap-3">
              {paragraphsList.map((p, idx) => (
                <div
                  key={`para-${idx}`}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 font-bengali text-sm">
                      {p.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-mono text-[10px] uppercase">
                      {p.category}
                    </span>
                  </div>
                  <p className="font-bengali text-slate-600 dark:text-slate-400 leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* USERS MANAGEMENT TAB */}
      {activeTab === 'users' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-bengali mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-500" />
            <span>নিবন্ধিত ব্যবহারকারী ও অ্যাকাউন্ট অনুমোদন</span>
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-semibold">
                <tr>
                  <th className="py-3 px-4">নাম</th>
                  <th className="py-3 px-4">ইমেইল</th>
                  <th className="py-3 px-4">রোল</th>
                  <th className="py-3 px-4">যুক্ত হয়েছেন</th>
                  <th className="py-3 px-4">স্ট্যাটাস</th>
                  <th className="py-3 px-4 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 font-bold text-slate-800 dark:text-slate-200 font-bengali">
                      {u.name}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-500">
                      {u.email}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {u.joined}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                        u.status === 'active'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        {u.status === 'active' ? 'অনুমোদিত (Active)' : 'অপেক্ষমাণ (Pending)'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => toggleUserStatus(u.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                          u.status === 'active'
                            ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                            : 'bg-emerald-600 text-white hover:bg-emerald-700'
                        }`}
                      >
                        {u.status === 'active' ? 'নিষ্ক্রিয় করুন' : 'অনুমোদন দিন'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
