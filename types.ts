import type { SimpleIcon } from "simple-icons";

// types.ts
export type WorkExperience = {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  logo: string;
};

export type WorkExperienceRaw = {
  title: string;
  company: string;
  location: string;
  description: string;
  logo: string;
  period?: string;
  startDate?: string;
  endDate?: string;
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  logo: string;
};

export type Skill = {
  name: string;
  icon: SimpleIcon; // simple-icons object (has .svg and .hex)
  color?: string;
  category: string;
};

export type SkillsByCategory = Record<string, Skill[]>;

export interface ResumeData {
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  navbar?: { href: string; label: string }[];
}

// types/prices.ts
export type PriceRow = {
  symbol: string; // BTC, ETH, SPY, BBCA.JK, etc.
  priceUsd: number;
  priceIdr?: number; // only for crypto from CMC here
  change24hPct: number; // +/- %
  source: "CMC" | "FINNHUB";
};
