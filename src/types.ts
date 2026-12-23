export type ThemeMode = 'light' | 'dark';

export interface ServiceOffering {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  accent: 'cobalt' | 'sky' | 'emerald';
  whatsappMessage: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: string;
  period: string;
  shortDescription: string;
  productView: {
    summary: string;
    outcomes: string[];
  };
  systemView: {
    architecture: string;
    highlights: string[];
  };
  tech: string[];
  githubUrl: string;
  accent: 'navy' | 'cobalt' | 'teal';
}

export interface TechCategory {
  id: string;
  title: string;
  items: TechSkillItem[];
}

export interface TechSkillItem {
  name: string;
  iconKey:
    | 'typescript'
    | 'javascript'
    | 'java'
    | 'cpp'
    | 'python'
    | 'nodejs'
    | 'nestjs'
    | 'express'
    | 'rest'
    | 'jwt'
    | 'django'
    | 'mongodb'
    | 'postgresql'
    | 'mysql'
    | 'git'
    | 'docker'
    | 'linux'
    | 'postman'
    | 'solidity'
    | 'web3'
    | 'ethereum'
    | 'react'
    | 'html'
    | 'css'
    | 'bootstrap'
    | 'dsa'
    | 'system';
  roleNote: string;
}

export interface ExperienceRecord {
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
  tech: string[];
}

export interface CoreExpertiseCard {
  id: string;
  title: string;
  badge: string;
  iconKey: TechSkillItem['iconKey'];
  description: string;
  ctaLabel: string;
  serviceMatch: string;
  accentHex: string;
}
