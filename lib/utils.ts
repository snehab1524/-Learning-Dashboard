import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Generate mock activity data for the contribution graph
export function generateActivityData(): { date: string; count: number }[] {
  const data = [];
  const today = new Date();
  for (let i = 90; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split("T")[0],
      count: Math.random() > 0.4 ? Math.floor(Math.random() * 5) : 0,
    });
  }
  return data;
}
