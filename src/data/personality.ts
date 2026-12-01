// 16가지 성격 유형 검사 (MBTI 스타일, 비공식).
// 질문 32개 = 축마다 8개(양쪽 방향 4개씩). 질문 문구는 언어마다 src/data/personality/<lang>.ts 에서 같은 순서로 씀.
// 답(1~5)이 '그렇다' 쪽일수록 그 질문의 pole 쪽으로 점수가 감.
import type { Locale } from '../i18n';
import en from './personality/en';
import ko from './personality/ko';
import ja from './personality/ja';
import es from './personality/es';
import de from './personality/de';
import fr from './personality/fr';
import zhHant from './personality/zh-hant';
import hi from './personality/hi';

export type Letter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type Axis = 'EI' | 'SN' | 'TF' | 'JP';
export const AXES: Axis[] = ['EI', 'SN', 'TF', 'JP'];

/** 질문 순서별 방향. 축이 골고루 섞이도록 배치 */
export const POLES: Letter[] = [
  'E', 'S', 'T', 'J', 'I', 'N', 'F', 'P',
  'E', 'N', 'T', 'P', 'I', 'S', 'F', 'J',
  'E', 'S', 'F', 'J', 'I', 'N', 'T', 'P',
  'E', 'N', 'F', 'P', 'I', 'S', 'T', 'J',
];

export const TYPES = [
  'ISTJ', 'ISFJ', 'INFJ', 'INTJ',
  'ISTP', 'ISFP', 'INFP', 'INTP',
  'ESTP', 'ESFP', 'ENFP', 'ENTP',
  'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ',
] as const;
export type TypeCode = (typeof TYPES)[number];

export interface TypeText {
  /** 유형 별명 (직접 지은 것. 다른 검사 사이트의 별명을 쓰지 말 것) */
  nick: string;
  summary: string;
  strengths: string[];
  watch: string[];
  jobs: string[];
}

export interface PersonalityText {
  ui: {
    intro: string;
    start: string;
    /** {n}/{total} */
    progress: string;
    scale: [string, string, string, string, string];
    back: string;
    next: string;
    seeResult: string;
    unanswered: string;
    yourType: string;
    letters: Record<Letter, string>;
    strengths: string;
    watch: string;
    jobs: string;
    retake: string;
    copyLink: string;
    copied: string;
    allTypes: string;
    disclaimer: string;
  };
  questions: string[];
  types: Record<TypeCode, TypeText>;
}

export const PERSONALITY: Record<Locale, PersonalityText> = { en, ko, ja, es, de, fr, 'zh-hant': zhHant, hi };
