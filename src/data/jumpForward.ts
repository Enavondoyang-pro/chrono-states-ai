import type { JumpForwardDuration } from "../types/game";

export type JumpForwardOption = {
  id: JumpForwardDuration;
  label: string;
  shortLabel: string;
  days: number;
  description: string;
};

export const jumpForwardOptions: JumpForwardOption[] = [
  {
    id: "1week",
    label: "1 неделя",
    shortLabel: "1 нед.",
    days: 7,
    description: "Короткий прыжок для точных операций и локальных решений.",
  },
  {
    id: "2weeks",
    label: "2 недели",
    shortLabel: "2 нед.",
    days: 14,
    description: "Подходит для тактических шагов и ограниченных кампаний.",
  },
  {
    id: "1month",
    label: "1 месяц",
    shortLabel: "1 мес.",
    days: 30,
    description: "Стандартный ход для большинства стратегических решений.",
  },
  {
    id: "3months",
    label: "3 месяца",
    shortLabel: "3 мес.",
    days: 91,
    description: "Средний прыжок для реформ, мобилизации и дипломатии.",
  },
  {
    id: "6months",
    label: "6 месяцев",
    shortLabel: "6 мес.",
    days: 182,
    description: "Длинный прыжок для масштабных программ и войн.",
  },
  {
    id: "1year",
    label: "1 год",
    shortLabel: "1 год",
    days: 365,
    description: "Максимальный прыжок. Риск неожиданных поворотов выше.",
  },
];

export function getJumpForwardOption(
  duration: JumpForwardDuration
): JumpForwardOption {
  return jumpForwardOptions.find((option) => option.id === duration) ?? jumpForwardOptions[2];
}

export function formatGameDate(date: { year: number; month: number; day: number }): string {
  const monthNames = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];

  const monthLabel = monthNames[Math.max(0, Math.min(11, date.month - 1))];

  return `${date.day} ${monthLabel} ${date.year}`;
}
