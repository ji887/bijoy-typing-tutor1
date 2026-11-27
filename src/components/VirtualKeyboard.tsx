'use client';

import React from 'react';
import { KEYBOARD_ROWS, KeyDefinition, FINGER_COLORS } from '@/lib/keyboardLayout';
import { BijoyKeyInfo } from '@/lib/bijoyEngine';

interface VirtualKeyboardProps {
  nextKeyInfo?: BijoyKeyInfo | null;
  activePhysicalKey?: string | null; // e.g. "KeyJ" or "j"
  pressedKeys?: Set<string>;
  showFingerColors?: boolean;
}

export default function VirtualKeyboard({
  nextKeyInfo,
  activePhysicalKey,
  pressedKeys = new Set(),
  showFingerColors = true,
}: VirtualKeyboardProps) {
  const isShiftRequired = Boolean(nextKeyInfo?.requiresShift);
  const targetKeyChar = nextKeyInfo?.key;

  const isKeyNext = (keyDef: KeyDefinition) => {
    if (!targetKeyChar) return false;
    if (keyDef.key === targetKeyChar || keyDef.shiftKey === targetKeyChar) {
      return true;
    }
    // Check shift keys when shift is required
    if (isShiftRequired && (keyDef.code === 'ShiftLeft' || keyDef.code === 'ShiftRight')) {
      return true;
    }
    return false;
  };

  const isKeyActive = (keyDef: KeyDefinition) => {
    return (
      pressedKeys.has(keyDef.key.toLowerCase()) ||
      pressedKeys.has(keyDef.code) ||
      (activePhysicalKey && (activePhysicalKey === keyDef.code || activePhysicalKey.toLowerCase() === keyDef.key.toLowerCase()))
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto select-none overflow-x-auto pb-1">
      <div className="min-w-[760px] p-3 rounded-2xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-xl backdrop-blur-sm">
        <div className="flex flex-col gap-1.5">
          {KEYBOARD_ROWS.map((row, rowIdx) => (
            <div key={`row-${rowIdx}`} className="flex gap-1.5 justify-center">
              {row.map((keyDef) => {
                const next = isKeyNext(keyDef);
                const active = isKeyActive(keyDef);
                const fingerColor = FINGER_COLORS[keyDef.finger];

                return (
                  <div
                    key={keyDef.code}
                    className={`
                      relative flex flex-col justify-between p-1.5 rounded-lg border text-center transition-all duration-150
                      ${keyDef.width || 'flex-1 min-w-[42px] h-[52px]'}
                      ${
                        next
                          ? 'ring-2 ring-emerald-500 bg-emerald-500/20 dark:bg-emerald-500/30 border-emerald-500 scale-105 shadow-lg shadow-emerald-500/30 z-10 animate-pulse'
                          : active
                          ? 'bg-emerald-600 text-white border-emerald-600 scale-95 shadow-inner'
                          : showFingerColors
                          ? `${fingerColor.bg} ${fingerColor.border} text-slate-800 dark:text-slate-200`
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                      }
                      hover:border-slate-400 dark:hover:border-slate-600 cursor-default
                    `}
                  >
                    {/* Shift Bengali Char (Top Left) & Shift QWERTY Key (Top Right) */}
                    {!keyDef.isSpecial ? (
                      <>
                        <div className="flex items-center justify-between text-[11px] leading-none">
                          <span
                            className={`font-bengali font-bold ${
                              next && isShiftRequired ? 'text-emerald-700 dark:text-emerald-300 scale-125' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {keyDef.bengaliShift}
                          </span>
                          <span className="font-mono text-[10px] text-slate-400 opacity-75">
                            {keyDef.shiftKey}
                          </span>
                        </div>

                        {/* Normal Bengali Char (Bottom Left) & Normal QWERTY Key (Bottom Right) */}
                        <div className="flex items-baseline justify-between mt-auto text-xs leading-none">
                          <span
                            className={`font-bengali text-sm font-extrabold ${
                              next && !isShiftRequired
                                ? 'text-emerald-600 dark:text-emerald-400 scale-125'
                                : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {keyDef.bengaliNormal}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                            {keyDef.key}
                          </span>
                        </div>
                      </>
                    ) : (
                      // Special Keys (Space, Shift, Caps, Enter, etc.)
                      <div className="flex flex-col items-center justify-center h-full">
                        <span className="text-xs font-semibold tracking-tight">
                          {keyDef.bengaliNormal}
                        </span>
                      </div>
                    )}

                    {/* Small dot for home-row orientation guides (F and J keys) */}
                    {(keyDef.code === 'KeyF' || keyDef.code === 'KeyJ') && (
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-0.5 rounded-full bg-slate-400/80 dark:bg-slate-500" />
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Keyboard Legend Footer */}
        <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-500/30 animate-pulse" />
              পরবর্তী কী (Next Key)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500/40" />
              তর্জনী (Index)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
              মধ্যমা (Middle)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
              অনামিকা (Ring)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/40" />
              কনিষ্ঠা (Pinky)
            </span>
          </div>
          <span className="text-[10px] text-slate-400">
            * প্রতিটি কীক্যাপে উপরে শিফট ও নিচে স্বাভাবিক বিজয় বর্ণ দেখানো হয়েছে
          </span>
        </div>
      </div>
    </div>
  );
}
