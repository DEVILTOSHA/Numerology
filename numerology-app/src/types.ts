export interface BirthData {
  day: number;
  month: number;
  year: number;
  name: string;
  gender: 'male' | 'female';
}

export interface PlaneAnalysis {
  name: string;
  numbers: number[];
  presentCount: number;
  status: 'strong' | 'partial' | 'weak' | 'empty';
  interpretation: string;
}

export interface LetterValue {
  letter: string;
  value: number;
}

export interface NameAnalysis {
  nameNumber: number;
  letterValues: LetterValue[];
  chaldeanSum: number;
  compatibility: {
    withDriver: { status: string; description: string };
    withConductor: { status: string; description: string };
  };
  suggestedNumbers?: string;
}

export interface Remedy {
  type: 'crystal' | 'color' | 'mantra' | 'habit' | 'donation' | 'diet' | 'activity';
  title: string;
  description: string;
}

export interface Diagnosis {
  area: string;
  issue: string;
  cause: string;
  severity: 'high' | 'medium' | 'low';
  remedies: Remedy[];
}

export interface NumerologyResult {
  driverNumber: number;
  conductorNumber: number;
  kuaNumber: number;
  loShuGrid: Record<number, { count: number; present: boolean }>;
  presentNumbers: number[];
  missingNumbers: number[];
  planeAnalyses: PlaneAnalysis[];
  nameAnalysis: NameAnalysis;
  diagnoses: Diagnosis[];
}

export type TabId = 'dashboard' | 'grid' | 'planes' | 'diagnosis' | 'remedies' | 'name';
