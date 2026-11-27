'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BijoyInputBuffer } from '@/lib/bijoyEngine';
import { sound } from '@/components/SoundEffects';
import confetti from 'canvas-confetti';
import {
  Gamepad2,
  Heart,
  Trophy,
  Zap,
  RotateCcw,
  Play,
  Volume2,
  VolumeX,
  Sparkles,
} from 'lucide-react';

interface FallingWord {
  id: string;
  word: string;
  x: number; // percentage from left (5% to 80%)
  y: number; // percentage from top (0% to 90%)
  speed: number;
}

const BENGALI_WORD_BANK = [
  'বাংলা', 'দেশ', 'স্বাধীনতা', 'মুক্তি', 'কলম', 'বই', 'শহীদ', 'ভাষা', 'একুশ',
  'জ্ঞান', 'বিজ্ঞান', 'শিক্ষার্থী', 'পরীক্ষা', 'নদী', 'আকাশ', 'সূর্য', 'বৃষ্টি',
  'শান্তি', 'আনন্দ', 'বন্ধু', 'বিশ্বাস', 'শক্তি', 'প্রভাত', 'সন্ধ্যা', 'বাতাস',
  'সুন্দর', 'স্বপ্ন', 'জীবন', 'হৃদয়', 'প্রেম', 'মাতৃভাষা', 'রক্ত', 'বীর', 'অমর',
  'ক্ষমা', 'বিজ্ঞান', 'সৃষ্টি', 'চেষ্টা', 'সম্পদ', 'নিশ্চয়', 'উষ্ণ', 'তৃষ্ণা'
];

export default function WordDropGamePage() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(5);
  const [level, setLevel] = useState<number>(1);
  const [combo, setCombo] = useState<number>(0);
  const [fallingWords, setFallingWords] = useState<FallingWord[]>([]);
  const [currentInput, setCurrentInput] = useState<string>('');

  const bufferRef = useRef<BijoyInputBuffer>(new BijoyInputBuffer());
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const spawnTimerRef = useRef<NodeJS.Timeout | null>(null);
  const arenaRef = useRef<HTMLDivElement>(null);

  // Load high score from storage
  useEffect(() => {
    const saved = localStorage.getItem('bijoy_game_highscore');
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setLives(5);
    setLevel(1);
    setCombo(0);
    setFallingWords([]);
    setCurrentInput('');
    bufferRef.current.reset();
    setTimeout(() => arenaRef.current?.focus(), 100);
  };

  // Spawn words loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawnInterval = Math.max(1600, 3200 - level * 300);
    spawnTimerRef.current = setInterval(() => {
      const randomWord = BENGALI_WORD_BANK[Math.floor(Math.random() * BENGALI_WORD_BANK.length)];
      const randomX = Math.floor(Math.random() * 70) + 10;
      const newWord: FallingWord = {
        id: Math.random().toString(36).substring(2, 9),
        word: randomWord,
        x: randomX,
        y: 0,
        speed: 0.8 + level * 0.25,
      };

      setFallingWords((prev) => [...prev, newWord]);
    }, spawnInterval);

    return () => {
      if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
    };
  }, [gameState, level]);

  // Main animation ticker (Moves words down)
  useEffect(() => {
    if (gameState !== 'playing') return;

    gameLoopRef.current = setInterval(() => {
      setFallingWords((prev) => {
        const nextWords: FallingWord[] = [];
        let lostLife = false;

        for (const w of prev) {
          const nextY = w.y + w.speed;
          if (nextY >= 88) {
            // Reached bottom! Lost life
            lostLife = true;
          } else {
            nextWords.push({ ...w, y: nextY });
          }
        }

        if (lostLife) {
          sound.playError();
          setCombo(0);
          setLives((l) => {
            const nextL = l - 1;
            if (nextL <= 0) {
              endGame();
            }
            return Math.max(0, nextL);
          });
        }

        return nextWords;
      });
    }, 100);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [gameState]);

  const endGame = useCallback(() => {
    setGameState('gameover');
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('bijoy_game_highscore', score.toString());
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    }
  }, [score, highScore]);

  // Handle typing input
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (gameState !== 'playing') return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      bufferRef.current.reset();
      setCurrentInput((prev) => prev.slice(0, -1));
      sound.playKeyClick();
      return;
    }

    if (['Shift', 'CapsLock', 'Control', 'Alt', 'Meta', 'Escape', 'Tab', 'Enter'].includes(e.key)) {
      return;
    }

    e.preventDefault();

    // Process through Bijoy Engine
    const { outputText, isBufferPending } = bufferRef.current.handleKey(e.key);
    if (isBufferPending) {
      sound.playKeyClick();
      return;
    }

    if (outputText) {
      const nextTyped = currentInput + outputText;
      setCurrentInput(nextTyped);
      sound.playKeyClick();

      // Check if matches any active falling word!
      const matchedWord = fallingWords.find((w) => w.word === nextTyped);

      if (matchedWord) {
        // Destroy word!
        sound.playSuccess();
        setFallingWords((prev) => prev.filter((w) => w.id !== matchedWord.id));
        setCurrentInput('');
        bufferRef.current.reset();

        // Calculate score & combo
        const earned = matchedWord.word.length * 10 * (combo + 1);
        setScore((s) => {
          const nextScore = s + earned;
          // Level up every 150 points
          const nextLevel = Math.floor(nextScore / 150) + 1;
          if (nextLevel > level) setLevel(nextLevel);
          return nextScore;
        });
        setCombo((c) => c + 1);
      }
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Gamepad2 className="w-4 h-4" />
            <span>বিজয় টাইপিং আর্কেড গেম</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bengali">
            ওয়ার্ড ড্রপ (Word Drop Arcade)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            আকাশ থেকে পড়া বাংলা শব্দগুলো নিচে পড়ার আগেই বিজয় ক্লাসিক কীবোর্ডে টাইপ করে ধ্বংস করুন!
          </p>
        </div>

        {/* Live HUD: Lives, Score & Level */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Heart
                key={`heart-${idx}`}
                className={`w-4 h-4 ${
                  idx < lives ? 'text-rose-500 fill-rose-500' : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
            <span className="text-[10px] text-emerald-700 dark:text-emerald-300 block font-semibold">স্কোর</span>
            <span className="text-lg font-black font-mono text-emerald-600 dark:text-emerald-400">{score}</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center">
            <span className="text-[10px] text-amber-700 dark:text-amber-300 block font-semibold">লেভেল</span>
            <span className="text-lg font-black font-mono text-amber-600 dark:text-amber-400">{level}</span>
          </div>
        </div>
      </div>

      {/* Game Arena Canvas */}
      <div
        ref={arenaRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative w-full h-[450px] sm:h-[500px] rounded-3xl bg-slate-950 border-4 border-slate-800 shadow-2xl overflow-hidden focus:outline-none focus:border-emerald-500 transition-colors select-none"
      >
        {/* Subtle Grid Stars Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        {/* Laser Defense Red Line at Bottom */}
        <div className="absolute bottom-10 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-rose-400 to-rose-500 shadow-lg shadow-rose-500/50 animate-pulse pointer-events-none" />

        {gameState === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm z-20 text-center p-6">
            <div className="p-4 rounded-3xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mb-4 animate-bounce">
              <Gamepad2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-extrabold text-white font-bengali mb-2">
              বিজয় ওয়ার্ড ড্রপ খেলায় প্রস্তুত?
            </h2>
            <p className="text-sm text-slate-400 max-w-md mb-6 leading-relaxed">
              শব্দগুলো নিচে লাল দাগ স্পর্শ করার পূর্বে বিজয় ক্লাসিক কীবোর্ডে টাইপ করে এন্টার ছাড়াই ধ্বংস করুন।
            </p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-xl shadow-emerald-500/30 transition-all hover:scale-105"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>খেলা শুরু করুন</span>
            </button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm z-20 text-center p-6">
            <div className="p-3.5 rounded-2xl bg-rose-500/20 text-rose-400 mb-3">
              <Trophy className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-extrabold text-white font-bengali mb-1">
              গেম ওভার! (Game Over)
            </h2>
            <p className="text-slate-400 text-sm mb-4">
              আপনার অর্জিত স্কোর: <span className="text-emerald-400 font-bold text-lg font-mono">{score}</span> | সেরা স্কোর: <span className="text-amber-400 font-bold text-lg font-mono">{highScore}</span>
            </p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>আবার খেলুন</span>
            </button>
          </div>
        )}

        {/* Falling Words Rendering */}
        {fallingWords.map((item) => {
          const isPrefix = currentInput && item.word.startsWith(currentInput);
          return (
            <div
              key={item.id}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                transition: 'top 0.1s linear',
              }}
              className={`absolute px-3 py-1.5 rounded-xl border font-bengali text-lg sm:text-xl font-bold shadow-lg transition-transform ${
                isPrefix
                  ? 'bg-emerald-500 text-white border-emerald-300 ring-4 ring-emerald-400/40 scale-110 z-10'
                  : 'bg-slate-900/90 text-slate-100 border-slate-700'
              }`}
            >
              {item.word}
            </div>
          );
        })}

        {/* Live Typing Bar at the Bottom */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-5 py-2 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-xl backdrop-blur-md">
          <span className="text-xs text-slate-400">টাইপ করছেন:</span>
          <span className="text-lg font-bold font-bengali text-emerald-400 min-w-[60px] text-center">
            {currentInput || '...'}
          </span>
        </div>
      </div>
    </div>
  );
}
