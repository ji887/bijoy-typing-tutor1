import { FingerPlacement } from './bijoyEngine';

export interface KeyDefinition {
  code: string; // KeyboardEvent.code e.g. "KeyJ"
  key: string; // normal key e.g. "j"
  shiftKey: string; // shift key e.g. "J"
  bengaliNormal: string; // Bijoy normal char e.g. "ক"
  bengaliShift: string; // Bijoy shift char e.g. "খ"
  width?: string; // Tailwind width class e.g. "w-16"
  finger: FingerPlacement;
  isSpecial?: boolean;
}

export const KEYBOARD_ROWS: KeyDefinition[][] = [
  // Row 1: Numbers & Tilde
  [
    { code: 'Backquote', key: '`', shiftKey: '~', bengaliNormal: '`', bengaliShift: '~', finger: 'left_pinky' },
    { code: 'Digit1', key: '1', shiftKey: '!', bengaliNormal: '১', bengaliShift: '!', finger: 'left_pinky' },
    { code: 'Digit2', key: '2', shiftKey: '@', bengaliNormal: '২', bengaliShift: '@', finger: 'left_ring' },
    { code: 'Digit3', key: '3', shiftKey: '#', bengaliNormal: '৩', bengaliShift: '#', finger: 'left_middle' },
    { code: 'Digit4', key: '4', shiftKey: '$', bengaliNormal: '৪', bengaliShift: '$', finger: 'left_index' },
    { code: 'Digit5', key: '5', shiftKey: '%', bengaliNormal: '৫', bengaliShift: '%', finger: 'left_index' },
    { code: 'Digit6', key: '6', shiftKey: '^', bengaliNormal: '৬', bengaliShift: '^', finger: 'right_index' },
    { code: 'Digit7', key: '7', shiftKey: '&', bengaliNormal: '৭', bengaliShift: 'ঁ', finger: 'right_index' },
    { code: 'Digit8', key: '8', shiftKey: '*', bengaliNormal: '৮', bengaliShift: '*', finger: 'right_middle' },
    { code: 'Digit9', key: '9', shiftKey: '(', bengaliNormal: '৯', bengaliShift: '(', finger: 'right_ring' },
    { code: 'Digit0', key: '0', shiftKey: ')', bengaliNormal: '০', bengaliShift: ')', finger: 'right_pinky' },
    { code: 'Minus', key: '-', shiftKey: '_', bengaliNormal: '-', bengaliShift: '_', finger: 'right_pinky' },
    { code: 'Equal', key: '=', shiftKey: '+', bengaliNormal: '=', bengaliShift: '+', finger: 'right_pinky' },
    { code: 'Backspace', key: 'Backspace', shiftKey: 'Backspace', bengaliNormal: '⌫', bengaliShift: '⌫', width: 'w-20', finger: 'right_pinky', isSpecial: true },
  ],

  // Row 2: QWERTY Row
  [
    { code: 'Tab', key: 'Tab', shiftKey: 'Tab', bengaliNormal: 'Tab', bengaliShift: 'Tab', width: 'w-16', finger: 'left_pinky', isSpecial: true },
    { code: 'KeyQ', key: 'q', shiftKey: 'Q', bengaliNormal: 'ঙ', bengaliShift: 'ং', finger: 'left_pinky' },
    { code: 'KeyW', key: 'w', shiftKey: 'W', bengaliNormal: 'য', bengaliShift: 'য়', finger: 'left_ring' },
    { code: 'KeyE', key: 'e', shiftKey: 'E', bengaliNormal: 'ড', bengaliShift: 'ঢ', finger: 'left_middle' },
    { code: 'KeyR', key: 'r', shiftKey: 'R', bengaliNormal: 'প', bengaliShift: 'ফ', finger: 'left_index' },
    { code: 'KeyT', key: 't', shiftKey: 'T', bengaliNormal: 'ট', bengaliShift: 'ঠ', finger: 'left_index' },
    { code: 'KeyY', key: 'y', shiftKey: 'Y', bengaliNormal: 'চ', bengaliShift: 'ছ', finger: 'right_index' },
    { code: 'KeyU', key: 'u', shiftKey: 'U', bengaliNormal: 'জ', bengaliShift: 'ঝ', finger: 'right_index' },
    { code: 'KeyI', key: 'i', shiftKey: 'I', bengaliNormal: 'হ', bengaliShift: 'ঞ', finger: 'right_middle' },
    { code: 'KeyO', key: 'o', shiftKey: 'O', bengaliNormal: 'গ', bengaliShift: 'ঘ', finger: 'right_ring' },
    { code: 'KeyP', key: 'p', shiftKey: 'P', bengaliNormal: 'ড়', bengaliShift: 'ঢ়', finger: 'right_pinky' },
    { code: 'BracketLeft', key: '[', shiftKey: '{', bengaliNormal: '[', bengaliShift: '{', finger: 'right_pinky' },
    { code: 'BracketRight', key: ']', shiftKey: '}', bengaliNormal: ']', bengaliShift: '}', finger: 'right_pinky' },
    { code: 'Backslash', key: '\\', shiftKey: '|', bengaliNormal: 'ৎ', bengaliShift: 'ঃ', width: 'w-16', finger: 'right_pinky' },
  ],

  // Row 3: Home Row
  [
    { code: 'CapsLock', key: 'CapsLock', shiftKey: 'CapsLock', bengaliNormal: 'Caps', bengaliShift: 'Caps', width: 'w-20', finger: 'left_pinky', isSpecial: true },
    { code: 'KeyA', key: 'a', shiftKey: 'A', bengaliNormal: 'ৃ', bengaliShift: 'র্', finger: 'left_pinky' },
    { code: 'KeyS', key: 's', shiftKey: 'S', bengaliNormal: 'ু', bengaliShift: 'ূ', finger: 'left_ring' },
    { code: 'KeyD', key: 'd', shiftKey: 'D', bengaliNormal: 'ি', bengaliShift: 'ী', finger: 'left_middle' },
    { code: 'KeyF', key: 'f', shiftKey: 'F', bengaliNormal: 'া', bengaliShift: 'অ', finger: 'left_index' },
    { code: 'KeyG', key: 'g', shiftKey: 'G', bengaliNormal: '্', bengaliShift: '।', finger: 'left_index' },
    { code: 'KeyH', key: 'h', shiftKey: 'H', bengaliNormal: 'ব', bengaliShift: 'ভ', finger: 'right_index' },
    { code: 'KeyJ', key: 'j', shiftKey: 'J', bengaliNormal: 'ক', bengaliShift: 'খ', finger: 'right_index' },
    { code: 'KeyK', key: 'k', shiftKey: 'K', bengaliNormal: 'ত', bengaliShift: 'থ', finger: 'right_middle' },
    { code: 'KeyL', key: 'l', shiftKey: 'L', bengaliNormal: 'দ', bengaliShift: 'ধ', finger: 'right_ring' },
    { code: 'Semicolon', key: ';', shiftKey: ':', bengaliNormal: ';', bengaliShift: ':', finger: 'right_pinky' },
    { code: 'Quote', key: "'", shiftKey: '"', bengaliNormal: "'", bengaliShift: '"', finger: 'right_pinky' },
    { code: 'Enter', key: 'Enter', shiftKey: 'Enter', bengaliNormal: '↵ Enter', bengaliShift: '↵ Enter', width: 'w-24', finger: 'right_pinky', isSpecial: true },
  ],

  // Row 4: Bottom Row
  [
    { code: 'ShiftLeft', key: 'Shift', shiftKey: 'Shift', bengaliNormal: '⇧ Shift', bengaliShift: '⇧ Shift', width: 'w-24', finger: 'left_pinky', isSpecial: true },
    { code: 'KeyZ', key: 'z', shiftKey: 'Z', bengaliNormal: '্র', bengaliShift: '্য', finger: 'left_pinky' },
    { code: 'KeyX', key: 'x', shiftKey: 'X', bengaliNormal: 'ো', bengaliShift: 'ৌ', finger: 'left_ring' },
    { code: 'KeyC', key: 'c', shiftKey: 'C', bengaliNormal: 'ে', bengaliShift: 'ৈ', finger: 'left_middle' },
    { code: 'KeyV', key: 'v', shiftKey: 'V', bengaliNormal: 'র', bengaliShift: 'ল', finger: 'left_index' },
    { code: 'KeyB', key: 'b', shiftKey: 'B', bengaliNormal: 'ন', bengaliShift: 'ণ', finger: 'left_index' },
    { code: 'KeyN', key: 'n', shiftKey: 'N', bengaliNormal: 'স', bengaliShift: 'ষ', finger: 'right_index' },
    { code: 'KeyM', key: 'm', shiftKey: 'M', bengaliNormal: 'ম', bengaliShift: 'শ', finger: 'right_middle' },
    { code: 'Comma', key: ',', shiftKey: '<', bengaliNormal: ',', bengaliShift: '<', finger: 'right_middle' },
    { code: 'Period', key: '.', shiftKey: '>', bengaliNormal: '.', bengaliShift: '>', finger: 'right_ring' },
    { code: 'Slash', key: '/', shiftKey: '?', bengaliNormal: '/', bengaliShift: '?', finger: 'right_pinky' },
    { code: 'ShiftRight', key: 'Shift', shiftKey: 'Shift', bengaliNormal: '⇧ Shift', bengaliShift: '⇧ Shift', width: 'w-28', finger: 'right_pinky', isSpecial: true },
  ],

  // Row 5: Space Bar Row
  [
    { code: 'ControlLeft', key: 'Ctrl', shiftKey: 'Ctrl', bengaliNormal: 'Ctrl', bengaliShift: 'Ctrl', width: 'w-16', finger: 'left_pinky', isSpecial: true },
    { code: 'AltLeft', key: 'Alt', shiftKey: 'Alt', bengaliNormal: 'Alt', bengaliShift: 'Alt', width: 'w-16', finger: 'thumb', isSpecial: true },
    { code: 'Space', key: ' ', shiftKey: ' ', bengaliNormal: 'স্পেসবার (Spacebar)', bengaliShift: 'স্পেসবার', width: 'flex-1', finger: 'thumb' },
    { code: 'AltRight', key: 'Alt', shiftKey: 'Alt', bengaliNormal: 'Alt', bengaliShift: 'Alt', width: 'w-16', finger: 'thumb', isSpecial: true },
    { code: 'ControlRight', key: 'Ctrl', shiftKey: 'Ctrl', bengaliNormal: 'Ctrl', bengaliShift: 'Ctrl', width: 'w-16', finger: 'right_pinky', isSpecial: true },
  ],
];

export const FINGER_COLORS: Record<FingerPlacement, { bg: string; border: string; text: string; glow: string }> = {
  left_pinky: { bg: 'bg-rose-500/15 dark:bg-rose-500/25', border: 'border-rose-400 dark:border-rose-500', text: 'text-rose-600 dark:text-rose-400', glow: 'shadow-rose-500/30' },
  left_ring: { bg: 'bg-amber-500/15 dark:bg-amber-500/25', border: 'border-amber-400 dark:border-amber-500', text: 'text-amber-600 dark:text-amber-400', glow: 'shadow-amber-500/30' },
  left_middle: { bg: 'bg-emerald-500/15 dark:bg-emerald-500/25', border: 'border-emerald-400 dark:border-emerald-500', text: 'text-emerald-600 dark:text-emerald-400', glow: 'shadow-emerald-500/30' },
  left_index: { bg: 'bg-blue-500/15 dark:bg-blue-500/25', border: 'border-blue-400 dark:border-blue-500', text: 'text-blue-600 dark:text-blue-400', glow: 'shadow-blue-500/30' },
  thumb: { bg: 'bg-purple-500/15 dark:bg-purple-500/25', border: 'border-purple-400 dark:border-purple-500', text: 'text-purple-600 dark:text-purple-400', glow: 'shadow-purple-500/30' },
  right_index: { bg: 'bg-blue-500/15 dark:bg-blue-500/25', border: 'border-blue-400 dark:border-blue-500', text: 'text-blue-600 dark:text-blue-400', glow: 'shadow-blue-500/30' },
  right_middle: { bg: 'bg-emerald-500/15 dark:bg-emerald-500/25', border: 'border-emerald-400 dark:border-emerald-500', text: 'text-emerald-600 dark:text-emerald-400', glow: 'shadow-emerald-500/30' },
  right_ring: { bg: 'bg-amber-500/15 dark:bg-amber-500/25', border: 'border-amber-400 dark:border-amber-500', text: 'text-amber-600 dark:text-amber-400', glow: 'shadow-amber-500/30' },
  right_pinky: { bg: 'bg-rose-500/15 dark:bg-rose-500/25', border: 'border-rose-400 dark:border-rose-500', text: 'text-rose-600 dark:text-rose-400', glow: 'shadow-rose-500/30' },
};
