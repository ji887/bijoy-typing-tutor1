// Bijoy Classic Keyboard Engine for In-Browser Typing Tutor
// Supports full Bijoy Classic QWERTY mapping, Pre-base vowel reordering (ি, ী, ে, ৈ, ো, ৌ),
// Reph (র্), Hasanta conjuncts (্), Ra-phala (্র), Ya-phala (্য), standalone vowels (অ-ঔ),
// and real-time next-key guidance.

export interface BijoyKeyInfo {
  key: string; // The physical key to press, e.g. "j", "N", " "
  displayKey: string; // Display for keycap or hint e.g. "j", "Shift + N"
  requiresShift: boolean;
  bengaliChar: string;
  finger: FingerPlacement;
  isSpecial?: boolean;
}

export type FingerPlacement =
  | 'left_pinky'
  | 'left_ring'
  | 'left_middle'
  | 'left_index'
  | 'thumb'
  | 'right_index'
  | 'right_middle'
  | 'right_ring'
  | 'right_pinky';

export const FINGER_NAMES: Record<FingerPlacement, { bn: string; en: string; hand: 'left' | 'right' }> = {
  left_pinky: { bn: 'বাম কনিষ্ঠা', en: 'Left Pinky', hand: 'left' },
  left_ring: { bn: 'বাম অনামিকা', en: 'Left Ring', hand: 'left' },
  left_middle: { bn: 'বাম মধ্যমা', en: 'Left Middle', hand: 'left' },
  left_index: { bn: 'বাম তর্জনী', en: 'Left Index', hand: 'left' },
  thumb: { bn: 'বৃদ্ধাঙ্গুলি', en: 'Thumb', hand: 'left' },
  right_index: { bn: 'ডান তর্জনী', en: 'Right Index', hand: 'right' },
  right_middle: { bn: 'ডান মধ্যমা', en: 'Right Middle', hand: 'right' },
  right_ring: { bn: 'ডান অনামিকা', en: 'Right Ring', hand: 'right' },
  right_pinky: { bn: 'ডান কনিষ্ঠা', en: 'Right Pinky', hand: 'right' },
};

// Finger assignments for standard QWERTY keys
export const KEY_TO_FINGER: Record<string, FingerPlacement> = {
  // Row 1 (Numbers)
  '`': 'left_pinky', '~': 'left_pinky',
  '1': 'left_pinky', '!': 'left_pinky',
  '2': 'left_ring', '@': 'left_ring',
  '3': 'left_middle', '#': 'left_middle',
  '4': 'left_index', '$': 'left_index',
  '5': 'left_index', '%': 'left_index',
  '6': 'right_index', '^': 'right_index',
  '7': 'right_index', '&': 'right_index',
  '8': 'right_middle', '*': 'right_middle',
  '9': 'right_ring', '(': 'right_ring',
  '0': 'right_pinky', ')': 'right_pinky',
  '-': 'right_pinky', '_': 'right_pinky',
  '=': 'right_pinky', '+': 'right_pinky',

  // Row 2 (Q row)
  'q': 'left_pinky', 'Q': 'left_pinky',
  'w': 'left_ring', 'W': 'left_ring',
  'e': 'left_middle', 'E': 'left_middle',
  'r': 'left_index', 'R': 'left_index',
  't': 'left_index', 'T': 'left_index',
  'y': 'right_index', 'Y': 'right_index',
  'u': 'right_index', 'U': 'right_index',
  'i': 'right_middle', 'I': 'right_middle',
  'o': 'right_ring', 'O': 'right_ring',
  'p': 'right_pinky', 'P': 'right_pinky',
  '[': 'right_pinky', '{': 'right_pinky',
  ']': 'right_pinky', '}': 'right_pinky',
  '\\': 'right_pinky', '|': 'right_pinky',

  // Row 3 (Home row)
  'a': 'left_pinky', 'A': 'left_pinky',
  's': 'left_ring', 'S': 'left_ring',
  'd': 'left_middle', 'D': 'left_middle',
  'f': 'left_index', 'F': 'left_index',
  'g': 'left_index', 'G': 'left_index',
  'h': 'right_index', 'H': 'right_index',
  'j': 'right_index', 'J': 'right_index',
  'k': 'right_middle', 'K': 'right_middle',
  'l': 'right_ring', 'L': 'right_ring',
  ';': 'right_pinky', ':': 'right_pinky',
  "'": 'right_pinky', '"': 'right_pinky',

  // Row 4 (Bottom row)
  'z': 'left_pinky', 'Z': 'left_pinky',
  'x': 'left_ring', 'X': 'left_ring',
  'c': 'left_middle', 'C': 'left_middle',
  'v': 'left_index', 'V': 'left_index',
  'b': 'left_index', 'B': 'left_index',
  'n': 'right_index', 'N': 'right_index',
  'm': 'right_middle', 'M': 'right_middle',
  ',': 'right_middle', '<': 'right_middle',
  '.': 'right_ring', '>': 'right_ring',
  '/': 'right_pinky', '?': 'right_pinky',

  ' ': 'thumb',
};

// Base Bijoy Classic Key Map (Direct mapping for single keystrokes)
export const BIJOY_KEY_MAP: Record<string, string> = {
  // Numbers
  '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫',
  '6': '৬', '7': '৭', '8': '৮', '9': '৯', '0': '০',
  
  // Shifted Numbers / Symbols
  '&': 'ঁ', // Chandra-bindu
  '|': 'ঃ', // Visarga
  '\\': 'ৎ', // Khanda Ta
  'G': '।', // Bengali Dari (Shift+g)

  // Consonants - Unshifted
  'j': 'ক',
  'o': 'গ',
  'q': 'ঙ',
  'y': 'চ',
  'u': 'জ',
  't': 'ট',
  'e': 'ড',
  'k': 'ত',
  'l': 'দ',
  'b': 'ন',
  'r': 'প',
  'h': 'ব',
  'm': 'ম',
  'w': 'য',
  'v': 'র',
  'n': 'স',
  'i': 'হ',
  'p': 'ড়',

  // Consonants - Shifted
  'J': 'খ',
  'O': 'ঘ',
  'I': 'ঞ',
  'Y': 'ছ',
  'U': 'ঝ',
  'T': 'ঠ',
  'E': 'ঢ',
  'B': 'ণ',
  'K': 'থ',
  'L': 'ধ',
  'R': 'ফ',
  'H': 'ভ',
  'M': 'শ',
  'N': 'ষ',
  'P': 'ঢ়',
  'W': 'য়',
  'V': 'ল',

  // Kar (Vowel Signs)
  'f': 'া', // Aa-kar
  'd': 'ি', // Hroshwo I-kar (Pre-base)
  'D': 'ী', // Dirgho I-kar (Pre-base / sign)
  's': 'ু', // Hroshwo U-kar
  'S': 'ূ', // Dirgho U-kar
  'a': 'ৃ', // Rri-kar
  'c': 'ে', // E-kar (Pre-base)
  'C': 'ৈ', // Oi-kar (Pre-base)
  'x': 'ো', // O-kar (Pre-base)
  'X': 'ৌ', // Ou-kar (Pre-base)

  // Special signs
  'g': '্', // Hasanta (Linker)
  'A': 'র্', // Reph (Pre-base typed in Bijoy)
  'z': '্র', // Ra-phala (্ + র)
  'Z': '্য', // Ya-phala (্ + য)
  'Q': 'ং', // Anusvara
  'F': 'অ', // Standalone Shoro O

  // Punctuation & English preservation
  ' ': ' ',
  ',': ',',
  '.': '.',
  ';': ';',
  ':': ':',
  '?': '?',
  '!': '!',
  '-': '-',
  '(': '(',
  ')': ')',
  '/': '/',
  '"': '"',
  "'": "'",
  '\n': '\n',
};

// Standalone vowels typed with Hasanta 'g' + vowel kar in Bijoy Classic
export const BIJOY_STANDALONE_VOWELS: Record<string, string> = {
  'F': 'অ', // g + F = অ (or Shift+F directly)
  'f': 'আ', // g + f = আ
  'd': 'ই', // g + d = ই
  'D': 'ঈ', // g + D = ঈ
  's': 'উ', // g + s = উ
  'S': 'ঊ', // g + S = ঊ
  'a': 'ঋ', // g + a = ঋ
  'c': 'এ', // g + c = এ
  'C': 'ঐ', // g + C = ঐ
  'x': 'ও', // g + x = ও
  'X': 'ঔ', // g + X = ঔ
  '1': 'ও', // alternate for ও
};

// Standalone vowels sequence definitions
export const STANDALONE_VOWEL_KEY_SEQS: Record<string, string[]> = {
  'অ': ['F'],
  'আ': ['g', 'f'],
  'ই': ['g', 'd'],
  'ঈ': ['g', 'D'],
  'উ': ['g', 's'],
  'ঊ': ['g', 'S'],
  'ঋ': ['g', 'a'],
  'এ': ['g', 'c'],
  'ঐ': ['g', 'C'],
  'ও': ['g', 'x'],
  'ঔ': ['g', 'X'],
};

// Pre-base Kar characters that in Bijoy Classic are pressed BEFORE the consonant
export const PRE_BASE_KARS = new Set(['ি', 'ী', 'ে', 'ৈ', 'ো', 'ৌ']);
export const PRE_BASE_KEYS = new Set(['d', 'D', 'c', 'C', 'x', 'X']);

// Reverse lookup: Bengali unit -> Keystrokes array
export const BENGALI_TO_BIJOY_KEYS: Record<string, string[]> = {
  // Digits
  '১': ['1'], '২': ['2'], '৩': ['3'], '৪': ['4'], '৫': ['5'],
  '৬': ['6'], '৭': ['7'], '৮': ['8'], '৯': ['9'], '০': ['0'],

  // Standalone Vowels
  'অ': ['F'],
  'আ': ['g', 'f'],
  'ই': ['g', 'd'],
  'ঈ': ['g', 'D'],
  'উ': ['g', 's'],
  'ঊ': ['g', 'S'],
  'ঋ': ['g', 'a'],
  'এ': ['g', 'c'],
  'ঐ': ['g', 'C'],
  'ও': ['g', 'x'],
  'ঔ': ['g', 'X'],

  // Consonants
  'ক': ['j'], 'খ': ['J'], 'গ': ['o'], 'ঘ': ['O'], 'ঙ': ['q'],
  'চ': ['y'], 'ছ': ['Y'], 'জ': ['u'], 'ঝ': ['U'], 'ঞ': ['I'],
  'ট': ['t'], 'ঠ': ['T'], 'ড': ['e'], 'ঢ': ['E'], 'ণ': ['B'],
  'ত': ['k'], 'থ': ['K'], 'দ': ['l'], 'ধ': ['L'], 'ন': ['b'],
  'প': ['r'], 'ফ': ['R'], 'ব': ['h'], 'ভ': ['H'], 'ম': ['m'],
  'য': ['w'], 'র': ['v'], 'ল': ['V'], 'শ': ['M'], 'ষ': ['N'],
  'স': ['n'], 'হ': ['i'], 'ড়': ['p'], 'ঢ়': ['P'], 'য়': ['W'],
  'ৎ': ['\\'], 'ং': ['Q'], 'ঃ': ['|'], 'ঁ': ['&'], '।': ['G'],

  // Common Special Conjuncts
  'ক্ষ': ['j', 'g', 'N'], // ক + ্ + ষ
  'জ্ঞ': ['u', 'g', 'I'], // জ + ্ + ঞ
  'ঞ্চ': ['I', 'g', 'y'], // ঞ + ্ + চ
  'ঞ্ছ': ['I', 'g', 'Y'], // ঞ + ্ + ছ
  'ঞ্জ': ['I', 'g', 'u'], // ঞ + ্ + জ
  'ত্ত': ['k', 'g', 'k'], // ত + ্ + ত
  'ত্ম': ['k', 'g', 'm'], // ত + ্ + ম
  'ত্র': ['k', 'z'],     // ত + Ra-phala
  'দ্ব': ['l', 'g', 'h'], // দ + ্ + ব
  'দ্ম': ['l', 'g', 'm'], // দ + ্ + ম
  'ধ্ন': ['L', 'g', 'b'], // ধ + ্ + ন
  'ন্ত': ['b', 'g', 'k'], // ন + ্ + ত
  'ন্দ': ['b', 'g', 'l'], // ন + ্ + দ
  'ন্ধ': ['b', 'g', 'L'], // ন + ্ + ধ
  'ন্ন': ['b', 'g', 'b'], // ন + ্ + ন
  'ম্প': ['m', 'g', 'r'], // ম + ্ + প
  'ম্ভ': ['m', 'g', 'H'], // ম + ্ + ভ
  'ম্ম': ['m', 'g', 'm'], // ম + ্ + ম
  'ল্ক': ['V', 'g', 'j'], // ল + ্ + ক
  'ল্প': ['V', 'g', 'r'], // ল + ্ + প
  'ল্ল': ['V', 'g', 'V'], // ল + ্ + ল
  'শ্চ': ['M', 'g', 'y'], // শ + ্ + চ
  'শ্ব': ['M', 'g', 'h'], // শ + ্ + ব
  'শ্ম': ['M', 'g', 'm'], // শ + ্ + ম
  'ষ্প': ['N', 'g', 'r'], // ষ + ্ + প
  'ষ্ট': ['N', 'g', 't'], // ষ + ্ + ট
  'ষ্ঠ': ['N', 'g', 'T'], // ষ + ্ + ঠ
  'ষ্ণ': ['N', 'g', 'B'], // ষ + ্ + ণ
  'স্ক': ['n', 'g', 'j'], // স + ্ + ক
  'স্ট': ['n', 'g', 't'], // স + ্ + ট
  'স্ত': ['n', 'g', 'k'], // স + ্ + ত
  'স্থ': ['n', 'g', 'K'], // স + ্ + থ
  'স্প': ['n', 'g', 'r'], // স + ্ + প
  'স্ফ': ['n', 'g', 'R'], // স + ্ + ফ
  'স্ম': ['n', 'g', 'm'], // স + ্ + ম
  'হ্ন': ['i', 'g', 'b'], // হ + ্ + ন
  'হ্ম': ['i', 'g', 'm'], // হ + ্ + ম
  'হ্ল': ['i', 'g', 'V'], // হ + ্ + ল
  'হু': ['i', 's'],
  'হৃ': ['i', 'a'],
};

// Conjunct and vowel breakdown descriptions for UI hints
export const CONJUNCT_EXPLANATIONS: Record<string, { formula: string; keys: string; tip: string }> = {
  // Standalone Vowels
  'অ': { formula: 'Shift + F', keys: 'Shift + F', tip: 'অ লিখতে কীবোর্ডে সরাসরি Shift + F চাপুন।' },
  'আ': { formula: 'হসন্ত (্) + া', keys: 'g + f', tip: 'আ লিখতে প্রথমে হসন্ত (g) চেপে এরপর f চাপুন।' },
  'ই': { formula: 'হসন্ত (্) + ি', keys: 'g + d', tip: 'ই লিখতে প্রথমে হসন্ত (g) চেপে এরপর d চাপুন।' },
  'ঈ': { formula: 'হসন্ত (্) + ী', keys: 'g + Shift+D', tip: 'ঈ লিখতে প্রথমে হসন্ত (g) চেপে এরপর Shift+D চাপুন।' },
  'উ': { formula: 'হসন্ত (্) + ু', keys: 'g + s', tip: 'উ লিখতে প্রথমে হসন্ত (g) চেপে এরপর s চাপুন।' },
  'ঊ': { formula: 'হসন্ত (্) + ূ', keys: 'g + Shift+S', tip: 'ঊ লিখতে প্রথমে হসন্ত (g) চেপে এরপর Shift+S চাপুন।' },
  'ঋ': { formula: 'হসন্ত (্) + ৃ', keys: 'g + a', tip: 'ঋ লিখতে প্রথমে হসন্ত (g) চেপে এরপর a চাপুন।' },
  'এ': { formula: 'হসন্ত (্) + ে', keys: 'g + c', tip: 'এ লিখতে প্রথমে হসন্ত (g) চেপে এরপর c চাপুন।' },
  'ঐ': { formula: 'হসন্ত (্) + ৈ', keys: 'g + Shift+C', tip: 'ঐ লিখতে প্রথমে হসন্ত (g) চেপে এরপর Shift+C চাপুন।' },
  'ও': { formula: 'হসন্ত (্) + ো', keys: 'g + x', tip: 'ও লিখতে প্রথমে হসন্ত (g) চেপে এরপর x চাপুন।' },
  'ঔ': { formula: 'হসন্ত (্) + ৌ', keys: 'g + Shift+X', tip: 'ঔ লিখতে প্রথমে হসন্ত (g) চেপে এরপর Shift+X চাপুন।' },

  // Conjuncts
  'ক্ষ': { formula: 'ক + ্ + ষ', keys: 'j + g + Shift+N', tip: 'ক্ষ তৈরি করতে ক (j), হসন্ত (g) এবং ষ (Shift+N) চাপুন' },
  'জ্ঞ': { formula: 'জ + ্ + ঞ', keys: 'u + g + Shift+I', tip: 'জ্ঞ তৈরি করতে জ (u), হসন্ত (g) এবং ঞ (Shift+I) চাপুন' },
  'ঞ্চ': { formula: 'ঞ + ্ + চ', keys: 'Shift+I + g + y', tip: 'ঞ্চ তৈরি করতে ঞ (Shift+I), হসন্ত (g) এবং চ (y) চাপুন' },
  'ঞ্জ': { formula: 'ঞ + ্ + জ', keys: 'Shift+I + g + u', tip: 'ঞ্জ তৈরি করতে ঞ (Shift+I), হসন্ত (g) এবং জ (u) চাপুন' },
  'ত্ত': { formula: 'ত + ্ + ত', keys: 'k + g + k', tip: 'ত-এ ত তৈরি করতে k, g এবং k চাপুন' },
  'ত্র': { formula: 'ত + ্র (র-ফলা)', keys: 'k + z', tip: 'ত-এ র-ফলা তৈরি করতে ত (k) এর পর z চাপুন' },
  'ন্দ': { formula: 'ন + ্ + দ', keys: 'b + g + l', tip: 'ন-এ দ তৈরি করতে b, g এবং l চাপুন' },
  'ন্ধ': { formula: 'ন + ্ + ধ', keys: 'b + g + Shift+L', tip: 'ন-এ ধ তৈরি করতে b, g এবং Shift+L চাপুন' },
  'ম্প': { formula: 'ম + ্ + প', keys: 'm + g + r', tip: 'ম-এ প তৈরি করতে m, g এবং r চাপুন' },
  'শ্চ': { formula: 'শ + ্ + চ', keys: 'Shift+M + g + y', tip: 'শ-এ চ তৈরি করতে Shift+M, g এবং y চাপুন' },
  'ষ্ট': { formula: 'ষ + ্ + ট', keys: 'Shift+N + g + t', tip: 'ষ-এ ট তৈরি করতে Shift+N, g এবং t চাপুন' },
  'ষ্ণ': { formula: 'ষ + ্ + ণ', keys: 'Shift+N + g + Shift+B', tip: 'ষ-এ ণ তৈরি করতে Shift+N, g এবং Shift+B চাপুন' },
  'স্ত': { formula: 'স + ্ + ত', keys: 'n + g + k', tip: 'স-এ ত তৈরি করতে n, g এবং k চাপুন' },
  'স্ত্র': { formula: 'স + ্ + ত + ্র', keys: 'n + g + k + z', tip: 'স-এ ত-এ র-ফলা তৈরি করতে n, g, k এবং z চাপুন' },
};

export interface BufferState {
  pendingHasanta: boolean;
  pendingPreBaseKar: string | null;
  pendingReph: boolean;
}

/**
 * BijoyInputBuffer handles stateful in-browser Bijoy typing.
 * It tracks pending pre-base vowels (ি, ী, ে, ৈ, ো, ৌ),
 * pending Reph (র্), and pending Hasanta (্).
 */
export class BijoyInputBuffer {
  private pendingPreBaseKar: string | null = null;
  private pendingReph: boolean = false;
  private pendingHasanta: boolean = false;

  public reset(): void {
    this.pendingPreBaseKar = null;
    this.pendingReph = false;
    this.pendingHasanta = false;
  }

  public getState(): BufferState {
    return {
      pendingHasanta: this.pendingHasanta,
      pendingPreBaseKar: this.pendingPreBaseKar,
      pendingReph: this.pendingReph,
    };
  }

  public cancelPending(): boolean {
    if (this.pendingHasanta || this.pendingPreBaseKar || this.pendingReph) {
      this.pendingHasanta = false;
      this.pendingPreBaseKar = null;
      this.pendingReph = false;
      return true;
    }
    return false;
  }

  public handleKey(key: string): { outputText: string; isBufferPending: boolean } {
    // 1. Check for Hasanta + standalone vowel combination (e.g. g + f -> আ, g + d -> ই, g + F -> অ)
    if (this.pendingHasanta) {
      this.pendingHasanta = false;
      if (BIJOY_STANDALONE_VOWELS[key]) {
        let result = BIJOY_STANDALONE_VOWELS[key];
        if (this.pendingReph) {
          result = 'র্' + result;
          this.pendingReph = false;
        }
        return { outputText: result, isBufferPending: false };
      } else {
        // Not a vowel, it was a conjunct connector!
        const nextChar = BIJOY_KEY_MAP[key] || key;
        let result = '্' + nextChar;
        return { outputText: result, isBufferPending: false };
      }
    }

    // 2. Check if key is Hasanta 'g'
    if (key === 'g') {
      this.pendingHasanta = true;
      return { outputText: '', isBufferPending: true };
    }

    // 3. Check for Reph 'A'
    if (key === 'A') {
      this.pendingReph = true;
      return { outputText: '', isBufferPending: true };
    }

    // 4. Check for Pre-base Kar keys: 'd' (ি), 'D' (ী), 'c' (ে), 'C' (ৈ), 'x' (ো), 'X' (ৌ)
    if (PRE_BASE_KEYS.has(key)) {
      this.pendingPreBaseKar = BIJOY_KEY_MAP[key];
      return { outputText: '', isBufferPending: true };
    }

    // 5. Normal character or consonant
    const mapped = BIJOY_KEY_MAP[key] ?? key;

    let chunk = '';
    // If Reph was pending, prepend 'র' + '্'
    if (this.pendingReph) {
      chunk += 'র্';
      this.pendingReph = false;
    }

    chunk += mapped;

    // If pre-base kar was waiting, append it AFTER the consonant
    if (this.pendingPreBaseKar) {
      chunk += this.pendingPreBaseKar;
      this.pendingPreBaseKar = null;
    }

    return { outputText: chunk, isBufferPending: false };
  }
}

export function makeKeyInfo(key: string, bengaliChar: string): BijoyKeyInfo {
  const requiresShift = (key >= 'A' && key <= 'Z' && key !== 'Enter' && key !== ' ') || ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_', '+', '{', '}', '|', ':', '"', '<', '>', '?'].includes(key);
  const displayKey = requiresShift && key.length === 1 && key >= 'A' && key <= 'Z' ? `Shift + ${key}` : key;
  const finger = KEY_TO_FINGER[key] || 'thumb';

  return {
    key,
    displayKey,
    requiresShift,
    bengaliChar,
    finger,
  };
}

export function findKeyForBengaliChar(char: string): string | null {
  for (const [key, val] of Object.entries(BIJOY_KEY_MAP)) {
    if (val === char) return key;
  }
  return null;
}

export interface NextKeyPrompt {
  keyInfo: BijoyKeyInfo;
  stepHint: string;
  sequenceKeys: string[];
  currentStepIndex: number;
}

/**
 * Dynamically resolves the EXACT next key the user must physically press right now,
 * accounting for live buffer state (pending Hasanta, pending Pre-base Kar, pending Reph).
 */
export function getNextRequiredKey(
  targetText: string,
  currentIndex: number,
  bufferState: BufferState
): NextKeyPrompt | null {
  if (currentIndex >= targetText.length) return null;

  const char = targetText[currentIndex];

  // 1. Space
  if (char === ' ') {
    return {
      keyInfo: { key: ' ', displayKey: 'Spacebar', requiresShift: false, bengaliChar: ' ', finger: 'thumb' },
      stepHint: 'স্পেসবার চাপুন',
      sequenceKeys: [' '],
      currentStepIndex: 0,
    };
  }

  // 2. Newline
  if (char === '\n') {
    return {
      keyInfo: { key: 'Enter', displayKey: 'Enter', requiresShift: false, bengaliChar: '↵', finger: 'right_pinky', isSpecial: true },
      stepHint: 'Enter চাপুন',
      sequenceKeys: ['Enter'],
      currentStepIndex: 0,
    };
  }

  // 3. Dari '।'
  if (char === '।') {
    return {
      keyInfo: makeKeyInfo('G', '।'),
      stepHint: 'দাঁড়ি দিতে Shift + G চাপুন',
      sequenceKeys: ['G'],
      currentStepIndex: 0,
    };
  }

  // 4. Standalone Vowels (অ, আ, ই, ঈ, উ, ঊ, ঋ, এ, ঐ, ও, ঔ)
  if (STANDALONE_VOWEL_KEY_SEQS[char]) {
    const seq = STANDALONE_VOWEL_KEY_SEQS[char];

    if (seq.length === 1) {
      // 'অ' -> 'F'
      const key = seq[0];
      return {
        keyInfo: makeKeyInfo(key, char),
        stepHint: `স্বরবর্ণ '${char}' লিখতে ${key === 'F' ? 'Shift + F' : key} চাপুন`,
        sequenceKeys: seq,
        currentStepIndex: 0,
      };
    } else {
      // Two-step vowel (e.g. 'আ' = 'g' + 'f')
      if (bufferState.pendingHasanta) {
        // Step 2: Already pressed 'g', now press the vowel Kar
        const secondKey = seq[1];
        return {
          keyInfo: makeKeyInfo(secondKey, char),
          stepHint: `ধাপ ২/২: এখন '${secondKey}' চাপুন -> স্বরবর্ণ '${char}' তৈরি হবে`,
          sequenceKeys: seq,
          currentStepIndex: 1,
        };
      } else {
        // Step 1: Must press 'g' (Hasanta) first
        return {
          keyInfo: makeKeyInfo('g', '্'),
          stepHint: `ধাপ ১/২: স্বরবর্ণ '${char}' লেখার জন্য প্রথমে হসন্ত (g) চাপুন`,
          sequenceKeys: seq,
          currentStepIndex: 0,
        };
      }
    }
  }

  // 5. Check if there's a Pre-Base Kar on this consonant!
  // In Unicode, the consonant cluster comes first, followed by pre-base kar (ি, ী, ে, ৈ, ো, ৌ)
  let clusterEnd = currentIndex;
  while (clusterEnd < targetText.length) {
    if (targetText[clusterEnd] === '্' && clusterEnd + 1 < targetText.length) {
      clusterEnd += 2;
    } else {
      break;
    }
  }
  const attachedNextChar = targetText[clusterEnd + 1];
  const isPreBaseKarAttached = attachedNextChar && PRE_BASE_KARS.has(attachedNextChar);

  if (isPreBaseKarAttached) {
    const karKey = findKeyForBengaliChar(attachedNextChar);
    if (karKey) {
      if (!bufferState.pendingPreBaseKar) {
        // Step 1: In Bijoy Classic, user must type Pre-base Kar FIRST!
        return {
          keyInfo: makeKeyInfo(karKey, attachedNextChar),
          stepHint: `পূর্বে কার: প্রথমে কার চিহ্ন '${attachedNextChar}' (${karKey}) চাপুন`,
          sequenceKeys: [karKey],
          currentStepIndex: 0,
        };
      } else {
        // Step 2: Kar is already pending in buffer, now type the consonant
        const consonantKey = findKeyForBengaliChar(char) || char;
        return {
          keyInfo: makeKeyInfo(consonantKey, char),
          stepHint: `ধাপ ২/২: এখন ব্যঞ্জনবর্ণ '${char}' (${consonantKey}) চাপুন`,
          sequenceKeys: [karKey, consonantKey],
          currentStepIndex: 1,
        };
      }
    }
  }

  // 6. Check for Reph (র্ = র + ্)
  if (char === 'র' && targetText[currentIndex + 1] === '্' && currentIndex + 2 < targetText.length) {
    if (!bufferState.pendingReph) {
      return {
        keyInfo: makeKeyInfo('A', 'র্'),
        stepHint: "রেফ (র্) তৈরি করতে Shift + A চাপুন",
        sequenceKeys: ['A'],
        currentStepIndex: 0,
      };
    } else {
      // Reph is pending, type the next consonant
      const nextConsonant = targetText[currentIndex + 2];
      const consonantKey = findKeyForBengaliChar(nextConsonant) || nextConsonant;
      return {
        keyInfo: makeKeyInfo(consonantKey, nextConsonant),
        stepHint: `রেফের পর ব্যঞ্জনবর্ণ '${nextConsonant}' (${consonantKey}) চাপুন`,
        sequenceKeys: ['A', consonantKey],
        currentStepIndex: 1,
      };
    }
  }

  // 7. Hasanta '্' within a conjunct
  if (char === '্') {
    return {
      keyInfo: makeKeyInfo('g', '্'),
      stepHint: "যুক্তবর্ণ তৈরি করতে হসন্ত (g) চাপুন",
      sequenceKeys: ['g'],
      currentStepIndex: 0,
    };
  }

  // 8. Normal Consonant, Post-base Kar (া, ু, ূ, ৃ), Digit, Punctuation
  const directKey = findKeyForBengaliChar(char);
  if (directKey) {
    return {
      keyInfo: makeKeyInfo(directKey, char),
      stepHint: `'${char}' টাইপ করতে '${directKey}' চাপুন`,
      sequenceKeys: [directKey],
      currentStepIndex: 0,
    };
  }

  // Fallback for English chars or punctuation
  return {
    keyInfo: makeKeyInfo(char, char),
    stepHint: `'${char}' চাপুন`,
    sequenceKeys: [char],
    currentStepIndex: 0,
  };
}

/**
 * Legacy decompose function preserved for backwards compatibility
 */
export function decomposeBengaliToBijoyKeys(text: string): BijoyKeyInfo[] {
  const result: BijoyKeyInfo[] = [];
  let i = 0;

  while (i < text.length) {
    const char = text[i];
    if (char === ' ') {
      result.push({ key: ' ', displayKey: 'Space', requiresShift: false, bengaliChar: ' ', finger: 'thumb' });
      i++;
      continue;
    }
    if (char === '\n') {
      result.push({ key: 'Enter', displayKey: 'Enter', requiresShift: false, bengaliChar: '↵', finger: 'right_pinky', isSpecial: true });
      i++;
      continue;
    }
    if (char === '।') {
      result.push(makeKeyInfo('G', '।'));
      i++;
      continue;
    }

    if (STANDALONE_VOWEL_KEY_SEQS[char]) {
      const seq = STANDALONE_VOWEL_KEY_SEQS[char];
      for (const k of seq) {
        result.push(makeKeyInfo(k, char));
      }
      i++;
      continue;
    }

    const key = findKeyForBengaliChar(char) || char;
    result.push(makeKeyInfo(key, char));
    i++;
  }

  return result;
}
