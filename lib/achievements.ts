export interface Achievement {
  id: string;
  threshold: number;
  title: string;
  koreanTitle: string;
  emoji: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "a1", threshold: 10, title: "First Ten", koreanTitle: "첫 열 번의 클릭", emoji: "🌱" },
  { id: "a2", threshold: 100, title: "Warmed Up", koreanTitle: "손가락 워밍업", emoji: "🔥" },
  { id: "a3", threshold: 500, title: "Getting Serious", koreanTitle: "진심 모드 돌입", emoji: "⚡" },
  { id: "a4", threshold: 1000, title: "Keycap Regular", koreanTitle: "키캡 단골", emoji: "🐹" },
  { id: "a5", threshold: 5000, title: "Click Master", koreanTitle: "클릭 마스터", emoji: "🏆" },
  { id: "a6", threshold: 10000, title: "Legendary Finger", koreanTitle: "전설의 손가락", emoji: "👑" },
];
