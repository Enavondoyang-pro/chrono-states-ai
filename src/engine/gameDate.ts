import type { GameDate, JumpForwardDuration } from "../types/game";
import { getJumpForwardOption } from "../data/jumpForward";

const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function createInitialGameDate(year = 2026): GameDate {
  return {
    year,
    month: 1,
    day: 1,
  };
}

export function addDaysToGameDate(date: GameDate, days: number): GameDate {
  let nextYear = date.year;
  let nextMonth = date.month;
  let nextDay = date.day + days;

  while (nextDay > getDaysInMonth(nextYear, nextMonth)) {
    nextDay -= getDaysInMonth(nextYear, nextMonth);
    nextMonth += 1;

    if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    }
  }

  return {
    year: nextYear,
    month: nextMonth,
    day: nextDay,
  };
}

export function advanceGameDateByDuration(
  date: GameDate,
  duration: JumpForwardDuration
): GameDate {
  const option = getJumpForwardOption(duration);
  return addDaysToGameDate(date, option.days);
}

export function getYearFromGameDate(date: GameDate): number {
  return date.year;
}

function getDaysInMonth(year: number, month: number): number {
  if (month === 2 && isLeapYear(year)) {
    return 29;
  }

  return DAYS_IN_MONTH[Math.max(0, Math.min(11, month - 1))];
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
