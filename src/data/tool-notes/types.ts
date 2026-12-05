// 도구 아래에 붙는 "계산 원리 · 실제 예시 · 자주 하는 실수" 데이터 형식.
import type { ToolId } from '../../tools';

export type ToolNote = { how: string[]; example: string; mistakes: string[] };
export type ToolNotes = {
  labels: { how: string; example: string; mistakes: string };
  notes: Partial<Record<ToolId, ToolNote>>;
};
