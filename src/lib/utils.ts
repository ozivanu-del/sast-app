import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .replace(/(^-|-$)/g, "");
}

export function getJenjangLabel(jenjang: string): string {
  const labels: Record<string, string> = {
    SD: "Sekolah Dasar",
    SMP: "Sekolah Menengah Pertama",
    SMA: "Sekolah Menengah Atas",
  };
  return labels[jenjang] || jenjang;
}

export function getHariList(): string[] {
  return ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
}

export function getJamPelajaran(jenjang: string): { jam: number; mulai: string; selesai: string }[] {
  if (jenjang === "SD") {
    return [
      { jam: 1, mulai: "07:00", selesai: "07:45" },
      { jam: 2, mulai: "07:45", selesai: "08:30" },
      { jam: 3, mulai: "08:30", selesai: "09:15" },
      { jam: 4, mulai: "09:30", selesai: "10:15" },
      { jam: 5, mulai: "10:15", selesai: "11:00" },
      { jam: 6, mulai: "11:00", selesai: "11:45" },
      { jam: 7, mulai: "13:00", selesai: "13:45" },
    ];
  }
  // SMP & SMA
  return [
    { jam: 1, mulai: "07:00", selesai: "07:45" },
    { jam: 2, mulai: "07:45", selesai: "08:30" },
    { jam: 3, mulai: "08:30", selesai: "09:15" },
    { jam: 4, mulai: "09:15", selesai: "10:00" },
    { jam: 5, mulai: "10:15", selesai: "11:00" },
    { jam: 6, mulai: "11:00", selesai: "11:45" },
    { jam: 7, mulai: "12:30", selesai: "13:15" },
    { jam: 8, mulai: "13:15", selesai: "14:00" },
    { jam: 9, mulai: "14:00", selesai: "14:45" },
    { jam: 10, mulai: "14:45", selesai: "15:30" },
  ];
}
