// 도구(·라디오) 페이지 아래에 보여 줄 관련 블로그 글.
// 값은 src/content/blog/ 의 주제 폴더 이름입니다. 그 언어로 쓴 글이 있는 것만 보여 줍니다.
// 도구 페이지에서 글로 가는 링크가 있어야 검색엔진이 글을 찾고, 방문자도 더 읽을 거리를 찾습니다.
import type { ToolId } from '../tools';

export const relatedTopics: Partial<Record<ToolId | 'radio', string[]>> = {
  'text-compare': ['document-version-diff'],
  metronome: ['metronome-4-week-plan'],
  tuner: ['guitar-tuning'],
  sudoku: ['sudoku-stuck-tips'],
  'focus-timer': ['pomodoro-study'],
  'date-calculator': ['count-days-between-dates'],
  'time-zone-converter': ['dst-gap-meeting-weeks'],
  'vat-calculator': ['latam-vat-rates', 'kleinunternehmer'],
  'us-paycheck': ['paycheck-2027-401k-ss-cap', 'first-paycheck', 'no-tax-on-overtime-paycheck', 'tax-changes-2027'],
  'jp-takehome': ['japan-take-home-pay', 'part-time-19-vs-20-hours', 'side-job-20man', 'japan-leaving-resident-tax', 'japan-pension-refund'],
  mortgage: ['loan-repayment-methods', 'sondertilgung'],
  'debt-payoff': ['snowball-vs-avalanche'],
  'self-employed-tax': ['freelancer-3-3-refund', 'tax-changes-2027'],
  'saas-cost': ['subscription-audit'],
  'password-generator': ['password-length-guide'],
  'import-cost': ['direct-purchase-customs', 'eu-3-euro-zoll', 'chile-online-imports', 'taiwan-import-2000', 'japan-tax-refund-korea-customs'],
  'loan-calculator': ['loan-refinance-fee', 'loan-repayment-methods', 'emi-formula'],
  'compound-interest-calculator': ['compound-50-monthly', 'youth-future-savings-2027'],
  'image-compressor': ['photo-size-kb', 'jee-main-2027-photo-size'],
  'image-to-pdf': ['photo-to-pdf'],
  'qr-code': ['wifi-qr-guests'],
  'car-diagnosis': ['rental-car-warning-lights', 'rental-car-english-phrases'],
  'fuel-economy': ['fuel-economy-units-mpg-l100km'],
  phrasebook: ['japan-travel-phrases', 'rental-car-english-phrases'],
  'transit-cards': ['korea-tmoney', 'taiwan-easycard-ipass'],
  trekking: ['trek-permits-nepal-patagonia', 'gr20-duree-reservation', 'camino-days-by-pace'],
  laundromat: ['japan-coin-laundry', 'korea-coin-laundry'],
  'personality-test': ['mbti-personality-test'],
  radio: ['language-radio-listening'],
};
