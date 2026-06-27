import type { BirthData, NumerologyResult, PlaneAnalysis, NameAnalysis, LetterValue, Diagnosis, Remedy } from './types';

function reduceToSingle(n: number): number {
  if (n === 11 || n === 22) return n;
  while (n > 9) n = n.toString().split('').reduce((s, d) => s + parseInt(d), 0);
  return n;
}

function sumDigits(s: string): number {
  return s.split('').reduce((sum, d) => sum + parseInt(d, 10), 0);
}

export function calcDriver(day: number): number {
  return reduceToSingle(day);
}

export function calcConductor(day: number, month: number, year: number): number {
  const total = sumDigits(`${day}${month}${year}`);
  return reduceToSingle(total);
}

export function calcKua(year: number, gender: 'male' | 'female'): number {
  const lastTwo = year % 100;
  const sum = reduceToSingle(lastTwo);
  let kua: number;
  if (gender === 'male') {
    kua = year >= 2000 ? 9 - sum : 10 - sum;
  } else {
    kua = year >= 2000 ? 6 + sum : 5 + sum;
  }
  kua = reduceToSingle(kua);
  if (kua === 5) kua = gender === 'male' ? 2 : 8;
  return kua;
}

export function calcLoShuGrid(day: number, month: number, year: number) {
  const digits = `${day}${month}${year}`.split('').map(Number);
  const grid: Record<number, { count: number; present: boolean }> = {};
  for (let i = 1; i <= 9; i++) grid[i] = { count: 0, present: false };
  for (const d of digits) {
    if (d >= 1 && d <= 9 && grid[d]) {
      grid[d].count++;
      grid[d].present = true;
    }
  }
  return grid;
}

const numberMeanings: Record<number, { title: string; positive: string; negative: string }> = {
  1: { title: 'Sun / Communication', positive: 'Confidence, leadership, creativity, independence', negative: 'Low confidence, communication issues, ego problems, dependent nature' },
  2: { title: 'Moon / Intuition', positive: 'Intuitive, emotional depth, cooperative, sensitive', negative: 'Emotional instability, weak intuition, mother issues, over-sensitivity' },
  3: { title: 'Jupiter / Knowledge', positive: 'Wisdom, learning, creativity, discipline', negative: 'Scattered thoughts, poor memory, lack of discipline, learning difficulties' },
  4: { title: 'Rahu / Stability', positive: 'Grounded, hardworking, practical, reliable', negative: 'Instability, laziness, lack of direction, procrastination' },
  5: { title: 'Mercury / Intelligence', positive: 'Adaptable, intelligent, versatile, communicative', negative: 'Restlessness, inconsistency, anxiety, over-thinking' },
  6: { title: 'Venus / Harmony', positive: 'Balanced, harmonious, responsible, beauty-loving', negative: 'Relationship issues, lack of balance, irresponsibility, vanity' },
  7: { title: 'Ketu / Spirituality', positive: 'Spiritual, analytical, deep thinker, mystical', negative: 'Detachment, isolation, over-analysis, skepticism' },
  8: { title: 'Saturn / Power', positive: 'Ambitious, powerful, disciplined, authoritative', negative: 'Struggles, delays, rigidity, material obsession' },
  9: { title: 'Mars / Leadership', positive: 'Courageous, leader, humanitarian, completion', negative: 'Anger, impulsiveness, aggression, incompletion' },
};

const planeConfigs = [
  { name: 'Mental', numbers: [4, 9, 2], desc: 'Thinking, mental energy, analytical ability' },
  { name: 'Emotional', numbers: [3, 5, 7], desc: 'Emotions, feelings, creativity, sensitivity' },
  { name: 'Practical', numbers: [8, 1, 6], desc: 'Action, practicality, material success' },
  { name: 'Thought / Knowledge', numbers: [4, 3, 8], desc: 'Thought process, knowledge acquisition, wisdom' },
  { name: 'Will / Determination', numbers: [9, 5, 1], desc: 'Willpower, determination, leadership' },
  { name: 'Expression / Communication', numbers: [2, 7, 6], desc: 'Communication, expression, artistic talent' },
  { name: 'Wisdom / Intuition', numbers: [4, 5, 6], desc: 'Wisdom, spiritual growth, intuitive knowledge' },
  { name: 'Action / Manifestation', numbers: [2, 5, 8], desc: 'Action, material manifestation, success' },
];

function getPlaneStatus(grid: Record<number, { count: number; present: boolean }>, nums: number[]): { count: number; status: 'strong' | 'partial' | 'weak' | 'empty' } {
  const present = nums.filter(n => grid[n]?.present).length;
  let status: 'strong' | 'partial' | 'weak' | 'empty';
  if (present === 3) status = 'strong';
  else if (present === 2) status = 'partial';
  else if (present === 1) status = 'weak';
  else status = 'empty';
  return { count: present, status };
}

function getPlaneInterpretation(name: string, status: string): string {
  const map: Record<string, string> = {
    strong: `Your ${name} Plane is fully activated — you have natural strengths in this area.`,
    partial: `Your ${name} Plane is partially active — some energy exists but needs development.`,
    weak: `Your ${name} Plane is weak — this area requires conscious effort and remedies.`,
    empty: `Your ${name} Plane is empty — you need to activate this area through specific practices.`,
  };
  return map[status] || '';
}

const chaldeanMap: Record<string, number> = {
  a: 1, i: 1, j: 1, q: 1, y: 1,
  b: 2, k: 2, r: 2,
  c: 3, g: 3, l: 3, s: 3,
  d: 4, m: 4, t: 4,
  e: 5, h: 5, n: 5, x: 5,
  u: 6, v: 6, w: 6,
  o: 7, z: 7,
  f: 8, p: 8,
};

export function calcChaldeanName(name: string): { letters: LetterValue[]; total: number; number: number } {
  const cleaned = name.replace(/[^a-zA-Z]/g, '').toLowerCase();
  const letters: LetterValue[] = [];
  let total = 0;
  for (const ch of cleaned) {
    const val = chaldeanMap[ch] || 0;
    letters.push({ letter: ch.toUpperCase(), value: val });
    total += val;
  }
  return { letters, total, number: reduceToSingle(total) };
}

function getCompatibility(num1: number, num2: number): { status: string; description: string } {
  const friendly: Record<number, number[]> = {
    1: [1, 3, 5, 7, 9],
    2: [2, 4, 6, 8],
    3: [1, 3, 5, 6, 7, 9],
    4: [2, 4, 7, 8],
    5: [1, 3, 5, 7, 9],
    6: [2, 3, 4, 6, 8, 9],
    7: [1, 3, 4, 5, 7, 9],
    8: [2, 4, 6, 8],
    9: [1, 3, 5, 6, 7, 9],
  };
  const neutral: Record<number, number[]> = {
    1: [2, 4, 6, 8],
    2: [1, 3, 5, 7, 9],
    3: [2, 4, 8],
    4: [1, 3, 5, 6, 9],
    5: [2, 4, 6, 8],
    6: [1, 5, 7],
    7: [2, 6, 8],
    8: [1, 3, 5, 7, 9],
    9: [2, 4, 8],
  };
  if (friendly[num1]?.includes(num2)) return { status: 'friendly', description: `${num1} and ${num2} are naturally harmonious and supportive.` };
  if (neutral[num1]?.includes(num2)) return { status: 'neutral', description: `${num1} and ${num2} have a balanced relationship — effort needed.` };
  return { status: 'challenging', description: `${num1} and ${num2} may create friction — awareness and adjustments help.` };
}

function getMissingNumberIssues(missing: number[]): Diagnosis[] {
  const map: Record<number, { area: string; issue: string; cause: string; remedies: Remedy[] }> = {
    1: {
      area: 'Communication & Self-Expression',
      issue: 'Struggles with confidence, public speaking, and asserting yourself',
      cause: 'Missing number 1 (Sun energy) — the seed of individuality and expression is absent',
      remedies: [
        { type: 'color', title: 'Wear Red / Orange', description: 'Wear red or orange clothes, especially on Sundays. Use a red tilak on your forehead.' },
        { type: 'crystal', title: 'Ruby or Red Coral', description: 'Wear a ruby or red coral ring on your right ring finger after consulting an astrologer.' },
        { type: 'habit', title: 'Sun Salutation (Surya Namaskar)', description: 'Practice 12 rounds of Surya Namaskar daily at sunrise facing east.' },
        { type: 'mantra', title: 'Om Suryaya Namah', description: 'Chant this mantra 108 times daily to activate Sun energy.' },
        { type: 'donation', title: 'Donate Red Items', description: 'Donate red clothes, wheat, or jaggery on Sundays to temples or the needy.' },
        { type: 'activity', title: 'Speak Your Truth', description: 'Practice daily affirmations and speak your mind honestly in safe spaces.' },
      ],
    },
    2: {
      area: 'Emotional Balance & Intuition',
      issue: 'Emotional instability, weak intuition, sensitivity to criticism',
      cause: 'Missing number 2 (Moon energy) — emotional grounding and intuitive flow are underdeveloped',
      remedies: [
        { type: 'color', title: 'Wear Pearl / White / Cream', description: 'Wear pearl jewelry, white or cream clothes, especially on Mondays.' },
        { type: 'crystal', title: 'Pearl or Moonstone', description: 'Wear a natural pearl or moonstone in a silver ring on your right little finger.' },
        { type: 'habit', title: 'Connect with Water', description: 'Spend time near water bodies, take evening walks, practice swimming.' },
        { type: 'mantra', title: 'Om Chandraya Namah', description: 'Chant this mantra 108 times during full moon nights.' },
        { type: 'donation', title: 'Donate White Items', description: 'Donate milk, rice, or white clothes on Mondays. Feed cows.' },
        { type: 'diet', title: 'Cooling Foods', description: 'Include milk, cucumber, mint, and coconut in your diet for emotional cooling.' },
      ],
    },
    3: {
      area: 'Knowledge & Learning',
      issue: 'Difficulty focusing, scattered thoughts, learning blocks',
      cause: 'Missing number 3 (Jupiter energy) — wisdom and disciplined knowledge are not flowing',
      remedies: [
        { type: 'color', title: 'Wear Yellow / Saffron', description: 'Wear yellow or saffron clothes on Thursdays. Use yellow accessories.' },
        { type: 'crystal', title: 'Yellow Sapphire or Topaz', description: 'Wear a yellow sapphire on your right index finger after expert advice.' },
        { type: 'habit', title: 'Study Routine', description: 'Set a fixed daily study time. Teach what you learn to others.' },
        { type: 'mantra', title: 'Om Gram Greem Graum Sah Gurave Namah', description: 'Chant this Jupiter mantra 108 times on Thursdays.' },
        { type: 'donation', title: 'Donate Yellow Items', description: 'Donate yellow clothes, bananas, or books to educational institutions.' },
        { type: 'activity', title: 'Learn a New Skill', description: 'Enroll in a course, attend workshops, or learn a musical instrument.' },
      ],
    },
    4: {
      area: 'Stability & Grounding',
      issue: 'Lack of direction, procrastination, feeling ungrounded',
      cause: 'Missing number 4 (Rahu energy) — stability and practical foundation are weak',
      remedies: [
        { type: 'color', title: 'Wear White / Cream / Light Grey', description: 'Wear white or light grey on Saturdays. Surround yourself with neutral colors.' },
        { type: 'crystal', title: 'Hessonite (Gomed) or White Sapphire', description: 'Wear hessonite in a silver ring on your right middle finger after consultation.' },
        { type: 'habit', title: 'Build Routine', description: 'Create a daily schedule and stick to it. Wake up at the same time daily.' },
        { type: 'mantra', title: 'Om Rahave Namah', description: 'Chant this mantra 108 times facing south-west direction.' },
        { type: 'donation', title: 'Donate Blue/Black Items', description: 'Donate blue or black clothes, sesame seeds, or blankets on Saturdays.' },
        { type: 'activity', title: 'Gardening', description: 'Plant trees or maintain a garden. Physical connection with earth helps grounding.' },
      ],
    },
    5: {
      area: 'Focus & Adaptability',
      issue: 'Restlessness, inconsistency, difficulty finishing tasks',
      cause: 'Missing number 5 (Mercury energy) — adaptability and focus are imbalanced',
      remedies: [
        { type: 'color', title: 'Wear Green / Yellow', description: 'Wear green or yellow clothes on Wednesdays. Use emerald accessories.' },
        { type: 'crystal', title: 'Emerald or Peridot', description: 'Wear an emerald on your right little finger after astrological consultation.' },
        { type: 'habit', title: 'Journaling', description: 'Write daily journals, set weekly goals, and review progress every Sunday.' },
        { type: 'mantra', title: 'Om Budhaya Namah', description: 'Chant this mantra 108 times on Wednesdays.' },
        { type: 'donation', title: 'Donate Green Items', description: 'Donate green clothes, green vegetables, or stationery items on Wednesdays.' },
        { type: 'diet', title: 'Eat Light & Fresh', description: 'Include green leafy vegetables, fresh fruits, and avoid processed foods.' },
      ],
    },
    6: {
      area: 'Relationships & Harmony',
      issue: 'Relationship challenges, lack of balance, difficulty with commitment',
      cause: 'Missing number 6 (Venus energy) — harmony, beauty and partnership energy is underactive',
      remedies: [
        { type: 'color', title: 'Wear Pink / White / Light Blue', description: 'Wear pink or white on Fridays. Use rose quartz or diamond accessories.' },
        { type: 'crystal', title: 'Diamond or Rose Quartz', description: 'Wear a diamond or rose quartz on your right ring finger or as a pendant.' },
        { type: 'habit', title: 'Practice Gratitude', description: 'Write 3 things you are grateful for daily. Spend quality time with loved ones.' },
        { type: 'mantra', title: 'Om Shukraya Namah', description: 'Chant this mantra 108 times on Fridays for relationship harmony.' },
        { type: 'donation', title: 'Donate Pink/White Items', description: 'Donate pink or white clothes, flowers, or perfumes on Fridays.' },
        { type: 'activity', title: 'Art & Beauty', description: 'Engage in art, music, dance, or decorate your living space beautifully.' },
      ],
    },
    7: {
      area: 'Spirituality & Inner Wisdom',
      issue: 'Feeling disconnected, overly analytical, lack of spiritual grounding',
      cause: 'Missing number 7 (Ketu energy) — spiritual depth and introspection are weak',
      remedies: [
        { type: 'color', title: 'Wear Green / Blue / Lavender', description: 'Wear green, blue, or lavender clothes on Tuesdays or during meditation.' },
        { type: 'crystal', title: 'Cat\'s Eye or Amethyst', description: 'Wear cat\'s eye or amethyst for spiritual connection and protection.' },
        { type: 'habit', title: 'Meditation', description: 'Practice 20 minutes of silent meditation daily. Try Vipassana or mindfulness.' },
        { type: 'mantra', title: 'Om Ketave Namah', description: 'Chant this mantra 108 times during twilight hours.' },
        { type: 'donation', title: 'Donate Green/Blue Items', description: 'Donate green or blue clothes, coconut, or feed dogs on Tuesdays.' },
        { type: 'activity', title: 'Yoga & Pranayama', description: 'Practice yoga, especially breathing exercises (Anulom Vilom) for inner balance.' },
      ],
    },
    8: {
      area: 'Power & Achievement',
      issue: 'Struggles with authority, career delays, feeling blocked or oppressed',
      cause: 'Missing number 8 (Saturn energy) — discipline, power and life lessons are not flowing easily',
      remedies: [
        { type: 'color', title: 'Wear Dark Blue / Black', description: 'Wear dark blue or black on Saturdays. Use blue sapphire if suitable.' },
        { type: 'crystal', title: 'Blue Sapphire or Lapis Lazuli', description: 'Wear blue sapphire on your right middle finger after expert consultation.' },
        { type: 'habit', title: 'Serve Elders', description: 'Serve your parents, elders, and those less fortunate. Practice humility.' },
        { type: 'mantra', title: 'Om Sham Shanaishcharaya Namah', description: 'Chant this mantra 108 times on Saturdays facing south.' },
        { type: 'donation', title: 'Donate Black/Blue Items', description: 'Donate black clothes, urad dal, sesame oil, or iron items on Saturdays.' },
        { type: 'activity', title: 'Work with Discipline', description: 'Set long-term goals, work consistently, and embrace delays as lessons.' },
      ],
    },
    9: {
      area: 'Leadership & Completion',
      issue: 'Difficulty finishing projects, anger issues, lack of direction',
      cause: 'Missing number 9 (Mars energy) — courage, completion and leadership energy is blocked',
      remedies: [
        { type: 'color', title: 'Wear Red / Orange / Coral', description: 'Wear red or orange on Tuesdays. Use coral or red coral accessories.' },
        { type: 'crystal', title: 'Red Coral or Carnelian', description: 'Wear red coral in a gold ring on your right ring finger after consultation.' },
        { type: 'habit', title: 'Physical Exercise', description: 'Engage in martial arts, running, or high-intensity workouts for energy activation.' },
        { type: 'mantra', title: 'Om Mangalaya Namah', description: 'Chant this mantra 108 times on Tuesdays for courage and drive.' },
        { type: 'donation', title: 'Donate Red Items', description: 'Donate red clothes, lentils, or red flowers on Tuesdays.' },
        { type: 'activity', title: 'Complete What You Start', description: 'Finish one pending task each day. Make a completion list and track progress.' },
      ],
    },
  };
  return missing.filter(n => map[n]).map(n => ({
    ...map[n],
    severity: 'high' as const,
  }));
}

function getPlaneBasedIssues(analyses: PlaneAnalysis[], missing: number[]): Diagnosis[] {
  const weakPlanes = analyses.filter(a => a.status === 'empty' || a.status === 'weak');
  const diagnoses: Diagnosis[] = [];
  for (const plane of weakPlanes) {
    const missingInPlane = plane.numbers.filter(n => missing.includes(n));
    if (missingInPlane.length === 0) continue;
    const issues: Record<string, { area: string; issue: string; cause: string; remedies: Remedy[] }> = {
      Mental: {
        area: 'Mental Clarity & Thinking',
        issue: 'Mental fog, lack of clarity, difficulty analyzing situations',
        cause: `Your Mental Plane (${plane.numbers.join('-')}) is ${plane.status} — thinking and analytical abilities need activation`,
        remedies: [
          { type: 'habit', title: 'Brain Exercises', description: 'Do puzzles, Sudoku, and memory games daily.' },
          { type: 'diet', title: 'Brain Foods', description: 'Include almonds, walnuts, and ghee in your diet.' },
          { type: 'activity', title: 'Learn Something New', description: 'Study a new subject or language for 30 minutes daily.' },
        ],
      },
      Emotional: {
        area: 'Emotional Health',
        issue: 'Emotional ups and downs, mood swings, difficulty connecting with feelings',
        cause: `Your Emotional Plane (${plane.numbers.join('-')}) is ${plane.status} — emotional intelligence needs nurturing`,
        remedies: [
          { type: 'habit', title: 'Emotional Journaling', description: 'Write your feelings daily without judgment.' },
          { type: 'activity', title: 'Therapy or Counseling', description: 'Talk to a counselor or trusted friend regularly.' },
          { type: 'diet', title: 'Calming Herbs', description: 'Drink chamomile tea, ashwagandha, or brahmi for emotional balance.' },
        ],
      },
      Practical: {
        area: 'Practical Action & Results',
        issue: 'Difficulty implementing ideas, lack of practical results',
        cause: `Your Practical Plane (${plane.numbers.join('-')}) is ${plane.status} — execution energy needs boosting`,
        remedies: [
          { type: 'habit', title: 'Action Plan', description: 'Break down goals into small daily actionable steps.' },
          { type: 'activity', title: 'Physical Work', description: 'Do manual work or exercise to ground your energy.' },
          { type: 'crystal', title: 'Red Jasper', description: 'Carry red jasper or hematite for grounding and practicality.' },
        ],
      },
    };
    if (issues[plane.name]) {
      diagnoses.push({ ...issues[plane.name], severity: plane.status === 'empty' ? 'high' : 'medium' });
    }
  }
  return diagnoses;
}

function getDriverConductorDiagnosis(driver: number, conductor: number): Diagnosis[] {
  const diagnoses: Diagnosis[] = [];
  const diff = Math.abs(driver - conductor);
  if (diff === 0) {
    diagnoses.push({
      area: 'Inner Alignment',
      issue: 'Driver and Conductor are the same — strong alignment but may lack variety in approach',
      cause: `Both your Driver (${driver}) and Conductor (${conductor}) are the same number, creating intense focused energy but possible rigidity.`,
      severity: 'low',
      remedies: [
        { type: 'habit', title: 'Embrace Flexibility', description: 'Practice doing things differently — take a new route, try new foods.' },
        { type: 'activity', title: 'Step Out of Comfort Zone', description: 'Do one thing each week that scares you or is unfamiliar.' },
      ],
    });
  } else if (diff <= 2) {
    diagnoses.push({
      area: 'Harmony',
      issue: 'Driver and Conductor are closely aligned — generally harmonious',
      cause: `Your Driver (${driver}) and Conductor (${conductor}) are close in energy, creating natural flow.`,
      severity: 'low',
      remedies: [
        { type: 'habit', title: 'Balance Check', description: 'Even in harmony, periodically check if you are honoring both your inner drive and outer path.' },
      ],
    });
  } else {
    diagnoses.push({
      area: 'Inner Conflict',
      issue: 'Tension between inner nature and outer life path',
      cause: `Your Driver (${driver}) and Conductor (${conductor}) are far apart — your inner drive and outer path may conflict.`,
      severity: 'medium',
      remedies: [
        { type: 'habit', title: 'Integration Practice', description: 'Meditate on how your driver number\'s qualities can serve your conductor number\'s journey.' },
        { type: 'activity', title: 'Journal the Conflict', description: 'Write down situations where your inner drive clashes with outer expectations.' },
      ],
    });
  }
  return diagnoses;
}

export function calculateNumerology(data: BirthData): NumerologyResult {
  const driverNumber = calcDriver(data.day);
  const conductorNumber = calcConductor(data.day, data.month, data.year);
  const kuaNumber = calcKua(data.year, data.gender);
  const loShuGrid = calcLoShuGrid(data.day, data.month, data.year);
  const presentNumbers = Object.entries(loShuGrid).filter(([, v]) => v.present).map(([k]) => parseInt(k));
  const missingNumbers = Object.entries(loShuGrid).filter(([, v]) => !v.present).map(([k]) => parseInt(k));

  const planeAnalyses: PlaneAnalysis[] = planeConfigs.map(pc => {
    const { count, status } = getPlaneStatus(loShuGrid, pc.numbers);
    return {
      name: pc.name,
      numbers: pc.numbers,
      presentCount: count,
      status,
      interpretation: getPlaneInterpretation(pc.name, status) + ` ${pc.desc}.`,
    };
  });

  const chaldean = calcChaldeanName(data.name);
  const nameAnalysis: NameAnalysis = {
    nameNumber: chaldean.number,
    letterValues: chaldean.letters,
    chaldeanSum: chaldean.total,
    compatibility: {
      withDriver: getCompatibility(driverNumber, chaldean.number),
      withConductor: getCompatibility(conductorNumber, chaldean.number),
    },
    suggestedNumbers: chaldean.number === 11 || chaldean.number === 22
      ? 'Master number — powerful but needs responsible use.'
      : `Consider name numbers ${driverNumber}, ${conductorNumber}, or numbers ending with these for best alignment.`,
  };

  const allDiagnoses: Diagnosis[] = [
    ...getMissingNumberIssues(missingNumbers),
    ...getPlaneBasedIssues(planeAnalyses, missingNumbers),
    ...getDriverConductorDiagnosis(driverNumber, conductorNumber),
  ];

  return {
    driverNumber,
    conductorNumber,
    kuaNumber,
    loShuGrid,
    presentNumbers,
    missingNumbers,
    planeAnalyses,
    nameAnalysis,
    diagnoses: allDiagnoses,
  };
}

export function getNumberMeaning(n: number) {
  return numberMeanings[n] || { title: 'Unknown', positive: '', negative: '' };
}

export function getFriendlyNumbers(n: number): number[] {
  const map: Record<number, number[]> = {
    1: [1, 3, 5, 7, 9], 2: [2, 4, 6, 8], 3: [1, 3, 5, 6, 7, 9],
    4: [2, 4, 7, 8], 5: [1, 3, 5, 7, 9], 6: [2, 3, 4, 6, 8, 9],
    7: [1, 3, 4, 5, 7, 9], 8: [2, 4, 6, 8], 9: [1, 3, 5, 6, 7, 9],
  };
  return map[n] || [];
}
