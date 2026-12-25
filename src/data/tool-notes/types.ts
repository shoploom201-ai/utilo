// 도구 아래에 붙는 "계산 원리 · 실제 예시 · 자주 하는 실수" 데이터 형식.
import type { ToolId } from '../../tools';

export type ToolSource = { name: string; url: string };

export type ToolNote = {
  how: string[];
  example: string;
  mistakes: string[];
  /** 선택: 세율·한도를 공식 자료로 확인한 날짜 (YYYY-MM-DD). sources 와 함께 표시 */
  checked?: string;
  /** 선택: 계산에 쓴 공식 자료 링크 */
  sources?: ToolSource[];
  /** 선택: 다음 해 제도 변경 안내 상자 */
  next?: { title: string; body: string; link?: { label: string; href: string } };
};
export type ToolNotes = {
  labels: { how: string; example: string; mistakes: string; checked: string; sources: string };
  notes: Partial<Record<ToolId, ToolNote>>;
};
