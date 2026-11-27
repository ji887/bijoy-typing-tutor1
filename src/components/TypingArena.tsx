'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  BijoyInputBuffer,
  BijoyKeyInfo,
  BufferState,
  getNextRequiredKey,
  NextKeyPrompt,
} from '@/lib/bijoyEngine';
import VirtualKeyboard from './VirtualKeyboard';
import FingerGuide from './FingerGuide';
import ConjunctHintCard from './ConjunctHintCard';
import TestResultModal, { TestResultData } from './TestResultModal';
import { sound } from './SoundEffects';
import {
  Volume2,
  VolumeX,
  Keyboard as KeyboardIcon,
  RotateCcw,
  Sparkles,
  Timer as TimerIcon,
  Zap,
  Target,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';

interface TypingArenaProps {
  title: string;
  targetText: string;
  durationSeconds?: number;
  onComplete?: (result: TestResultData) => void;
  onNextLesson?: () => void;
}

export default function TypingArena({
  title,
  targetText,
  durationSeconds,
  onComplete,
  onNextLesson,
}: TypingArenaProps) {
  const [typedChars, setTypedChars] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [mistakesCount, setMistakesCount] = useState<number>(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState<number>(0);
  const [missedKeys, setMissedKeys] = useState<Record<string, number>>({});

  // Dynamic buffer state for live UI reactivity
  const [bufferState, setBufferState] = useState<BufferState>({
    pendingHasanta: false,
    pendingPreBaseKar: null,
    pendingReph: false,
  });

  // Timing & Performance
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(durationSeconds || 60);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [wpm, setWpm] = useState<number>(0);
  const [cpm, setCpm] = useState<number>(0);
  const [accuracy, setAccuracy] = useState<number>(100);

  // UI Toggles
  const [showKeyboard, setShowKeyboard] = useState<boolean>(true);
  const [showHints, setShowHints] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activePhysicalKey, setActivePhysicalKey] = useState<string | null>(null);
  const [showResultModal, setShowResultModal] = useState<boolean>(false);

  // In-browser Bijoy State Buffer
  const bufferRef = useRef<BijoyInputBuffer>(new BijoyInputBuffer());
  const arenaRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);

  // Initialize
  useEffect(() => {
    resetTest();
  }, [targetText, durationSeconds]);

  const resetTest = useCallback(() => {
    setTypedChars('');
    setCurrentIndex(0);
    setMistakesCount(0);
    setTotalKeystrokes(0);
    setMissedKeys({});
    setStartTime(null);
    setElapsedSeconds(0);
    setRemainingSeconds(durationSeconds || 60);
    setIsFinished(false);
    setWpm(0);
    setCpm(0);
    setAccuracy(100);
    setShowResultModal(false);
    bufferRef.current.reset();
    setBufferState({
      pendingHasanta: false,
      pendingPreBaseKar: null,
      pendingReph: false,
    });
  }, [durationSeconds]);

  // Timer Tick Loop
  useEffect(() => {
    if (!startTime || isFinished) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - startTime) / 1000);
      setElapsedSeconds(elapsed);

      if (durationSeconds) {
        const left = Math.max(0, durationSeconds - elapsed);
        setRemainingSeconds(left);
        if (left <= 0) {
          finishTest();
        }
      }

      const minutes = elapsed / 60 || 0.016;
      const words = currentIndex / 5;
      const liveWpm = Math.round(words / minutes);
      const liveCpm = Math.round(currentIndex / minutes);
      setWpm(liveWpm);
      setCpm(liveCpm);
    }, 500);

    return () => clearInterval(interval);
  }, [startTime, isFinished, currentIndex, durationSeconds]);

  // Finish Test
  const finishTest = useCallback(() => {
    setIsFinished(true);
    sound.playSuccess();

    const timeSpent = elapsedSeconds || 1;
    const minutes = timeSpent / 60 || 0.016;
    const finalWpm = Math.round((currentIndex / 5) / minutes);
    const finalCpm = Math.round(currentIndex / minutes);
    const finalAccuracy = totalKeystrokes > 0 ? Math.max(0, Math.round(((totalKeystrokes - mistakesCount) / totalKeystrokes) * 1000) / 10) : 100;

    const resultData: TestResultData = {
      wpm: finalWpm,
      cpm: finalCpm,
      accuracy: finalAccuracy,
      timeSeconds: timeSpent,
      mistakesCount,
      missedKeys,
      testTitle: title,
    };

    if (onComplete) {
      onComplete(resultData);
    }
    setShowResultModal(true);
  }, [elapsedSeconds, currentIndex, totalKeystrokes, mistakesCount, missedKeys, title, onComplete]);

  // Auto-scroll caret into view inside the text box
  useEffect(() => {
    if (caretRef.current && textContainerRef.current) {
      const caret = caretRef.current;
      const container = textContainerRef.current;
      const caretTop = caret.offsetTop;
      const containerTop = container.scrollTop;
      const containerHeight = container.clientHeight;

      if (caretTop < containerTop || caretTop > containerTop + containerHeight - 60) {
        container.scrollTo({
          top: Math.max(0, caretTop - 40),
          behavior: 'smooth',
        });
      }
    }
  }, [currentIndex]);

  // Dynamically calculate the EXACT next physical key required right now based on live buffer
  const currentKeyPrompt: NextKeyPrompt | null = getNextRequiredKey(targetText, currentIndex, bufferState);
  const currentKeyInfo: BijoyKeyInfo | null = currentKeyPrompt?.keyInfo || null;
  const currentChar = targetText[currentIndex] || '';

  // Intercept Keyboard Input
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      // Don't capture system shortcuts
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      // Handle Backspace
      if (e.key === 'Backspace') {
        e.preventDefault();
        // If a buffer state was pending (e.g. pressed 'g' by accident), cancel it first
        const hadPending = bufferRef.current.cancelPending();
        setBufferState(bufferRef.current.getState());

        if (!hadPending && currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1);
          setTypedChars((prev) => prev.slice(0, -1));
        }
        sound.playKeyClick();
        return;
      }

      // Ignore lone modifier keys
      if (['Shift', 'CapsLock', 'Control', 'Alt', 'Meta', 'Escape', 'Tab'].includes(e.key)) {
        return;
      }

      e.preventDefault();

      // Start timer on first keystroke
      if (!startTime) {
        setStartTime(Date.now());
      }

      // Visual feedback for virtual keyboard
      setActivePhysicalKey(e.code);
      setTimeout(() => setActivePhysicalKey(null), 150);

      setTotalKeystrokes((prev) => prev + 1);

      // Ingest key into Bijoy Classic Engine
      const { outputText, isBufferPending } = bufferRef.current.handleKey(e.key);

      // Synchronize buffer state with React so UI and Virtual Keyboard instantly react!
      setBufferState(bufferRef.current.getState());

      // If key is a buffer state (like 'g' for hasanta, 'A' for reph, or pre-base 'd' for ি)
      if (isBufferPending) {
        sound.playKeyClick();
        return;
      }

      // If outputText was emitted by Bijoy engine
      if (outputText) {
        // Compare with expected target slice
        const targetSlice = targetText.slice(currentIndex, currentIndex + outputText.length);

        if (outputText === targetSlice) {
          // Correct keystroke!
          sound.playKeyClick();
          const nextIndex = currentIndex + outputText.length;
          setCurrentIndex(nextIndex);
          setTypedChars((prev) => prev + outputText);

          // Update accuracy
          const currentTotal = totalKeystrokes + 1;
          const currentMistakes = mistakesCount;
          setAccuracy(Math.max(0, Math.round(((currentTotal - currentMistakes) / currentTotal) * 1000) / 10));

          // Check if target text is completed!
          if (nextIndex >= targetText.length) {
            finishTest();
          }
        } else {
          // Mistake!
          sound.playError();
          setMistakesCount((prev) => prev + 1);
          const expectedChar = targetText[currentIndex] || 'unknown';
          setMissedKeys((prev) => ({
            ...prev,
            [expectedChar]: (prev[expectedChar] || 0) + 1,
          }));

          const currentTotal = totalKeystrokes + 1;
          const currentMistakes = mistakesCount + 1;
          setAccuracy(Math.max(0, Math.round(((currentTotal - currentMistakes) / currentTotal) * 1000) / 10));
        }
      }
    },
    [startTime, currentIndex, targetText, totalKeystrokes, mistakesCount, finishTest]
  );

  return (
    <div
      ref={arenaRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="w-full flex flex-col gap-5 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 rounded-3xl transition-all"
    >
      {/* Top Controls & Live HUD Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Title & Mode */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-bengali">
            {title}
          </h2>
          <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              বিজয় ক্লাসিক ইঞ্জিন সক্রিয়
            </span>
            <span>•</span>
            <span>QWERTY কীবোর্ডে সরাসরি বিজয় ক্লাসিক টাইপ করুন</span>
          </div>
        </div>

        {/* Live HUD Badges: WPM, Accuracy, Timer */}
        <div className="flex items-center gap-3">
          {/* Timer Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <TimerIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block leading-none">সময়</span>
              <span className="text-base font-black font-mono text-slate-800 dark:text-slate-200">
                {durationSeconds ? `${remainingSeconds}s` : `${elapsedSeconds}s`}
              </span>
            </div>
          </div>

          {/* WPM Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
            <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <div className="text-right">
              <span className="text-[10px] text-emerald-700 dark:text-emerald-300 block leading-none">WPM</span>
              <span className="text-base font-black font-mono text-emerald-600 dark:text-emerald-400">
                {wpm}
              </span>
            </div>
          </div>

          {/* Accuracy Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60">
            <Target className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <div className="text-right">
              <span className="text-[10px] text-teal-700 dark:text-teal-300 block leading-none">নির্ভুলতা</span>
              <span className="text-base font-black font-mono text-teal-600 dark:text-teal-400">
                {accuracy.toFixed(0)}%
              </span>
            </div>
          </div>

          {/* Controls Toggles */}
          <div className="flex items-center gap-1 pl-2 border-l border-slate-200 dark:border-slate-800">
            {/* Sound Toggle */}
            <button
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                sound.enabled = next;
              }}
              title={soundEnabled ? 'সাউন্ড বন্ধ করুন' : 'সাউন্ড চালু করুন'}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-500" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Keyboard Visibility Toggle */}
            <button
              onClick={() => setShowKeyboard(!showKeyboard)}
              title={showKeyboard ? 'ভার্চুয়াল কিবোর্ড লুকান' : 'ভার্চুয়াল কিবোর্ড দেখান'}
              className={`p-2 rounded-lg transition-colors ${
                showKeyboard
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <KeyboardIcon className="w-4 h-4" />
            </button>

            {/* Hints Visibility Toggle */}
            <button
              onClick={() => setShowHints(!showHints)}
              title={showHints ? 'যুক্তবর্ণ নির্দেশিকা লুকান' : 'যুক্তবর্ণ নির্দেশিকা দেখান'}
              className={`p-2 rounded-lg transition-colors ${
                showHints
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </button>

            {/* Restart Button */}
            <button
              onClick={resetTest}
              title="নতুন করে শুরু করুন"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Live Step Guidance Banner (ধাপে ধাপে টাইপিং নির্দেশনা) */}
      {currentKeyPrompt && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 text-white shadow-lg shadow-emerald-700/20 animate-fadeIn">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-amber-300">
              পরবর্তী কী
            </span>
            <span className="text-sm sm:text-base font-bold font-bengali">
              {currentKeyPrompt.stepHint}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Active buffer status notice */}
            {bufferState.pendingHasanta && (
              <span className="text-xs px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold animate-pulse">
                হসন্ত (g) সক্রিয় – এবার স্বরবর্ণের বোতাম চাপুন
              </span>
            )}
            {bufferState.pendingPreBaseKar && (
              <span className="text-xs px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold animate-pulse">
                কার চিহ্ন ({bufferState.pendingPreBaseKar}) অপেক্ষমাণ – এবার ব্যঞ্জনবর্ণ চাপুন
              </span>
            )}

            {/* Prominent Next Key Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-slate-900 font-mono font-black text-sm shadow-md">
              <span className="text-xs text-slate-400">কী:</span>
              <span className="text-emerald-700 text-base">{currentKeyPrompt.keyInfo.displayKey}</span>
            </div>
          </div>
        </div>
      )}

      {/* Typing Display Arena */}
      <div
        ref={textContainerRef}
        onClick={() => arenaRef.current?.focus()}
        className="relative w-full min-h-[140px] max-h-[220px] overflow-y-auto p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 shadow-sm font-bengali text-2xl sm:text-3xl leading-relaxed tracking-wide select-none cursor-text transition-all"
      >
        {/* Render each character of target text with state coloring */}
        {targetText.split('').map((char, idx) => {
          const isTyped = idx < currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <span
              key={`char-${idx}`}
              ref={isCurrent ? caretRef : undefined}
              className={`relative transition-colors ${
                isTyped
                  ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                  : isCurrent
                  ? 'text-slate-900 dark:text-white bg-emerald-500/20 rounded px-0.5'
                  : 'text-slate-400/70 dark:text-slate-600'
              }`}
            >
              {/* Blinking Caret Indicator */}
              {isCurrent && (
                <span className="absolute -left-[1px] top-1 bottom-1 w-[2.5px] bg-emerald-500 rounded-full animate-caret" />
              )}
              {char === ' ' ? ' ' : char}
            </span>
          );
        })}

        {/* Input Focus Prompt Overlay */}
        <div className="absolute right-4 bottom-3 text-xs text-slate-400 pointer-events-none flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          কীবোর্ডের বোতাম চেপে টাইপ করুন
        </div>
      </div>

      {/* Conjunct & Vowel Helper Card */}
      {showHints && <ConjunctHintCard currentChar={currentChar} />}

      {/* Visual Finger Placement Guide */}
      {showHints && currentKeyInfo && (
        <FingerGuide
          activeFinger={currentKeyInfo.finger}
          requiresShift={currentKeyInfo.requiresShift}
        />
      )}

      {/* On-Screen Virtual Bijoy Keyboard */}
      {showKeyboard && (
        <VirtualKeyboard
          nextKeyInfo={currentKeyInfo}
          activePhysicalKey={activePhysicalKey}
        />
      )}

      {/* Post-Test Result & Certificate Modal */}
      <TestResultModal
        isOpen={showResultModal}
        onClose={() => setShowResultModal(false)}
        onRestart={resetTest}
        onNext={onNextLesson}
        result={{
          wpm,
          cpm,
          accuracy,
          timeSeconds: elapsedSeconds || 1,
          mistakesCount,
          missedKeys,
          testTitle: title,
        }}
      />
    </div>
  );
}
