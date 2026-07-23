export const APP_NAME = "SAST";
export const APP_FULL_NAME = "Sistem Administrasi Sekolah Terpadu";

export const MENU_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["admin", "kepsek", "guru"],
  },
  {
    label: "Data Guru",
    href: "/dashboard/guru",
    icon: "Users",
    roles: ["admin", "kepsek"],
  },
  {
    label: "Data Siswa",
    href: "/dashboard/siswa",
    icon: "GraduationCap",
    roles: ["admin", "kepsek", "guru"],
  },
  {
    label: "Data Kelas",
    href: "/dashboard/kelas",
    icon: "School",
    roles: ["admin", "kepsek"],
  },
  {
    label: "Jadwal Mengajar",
    href: "/dashboard/jadwal",
    icon: "Calendar",
    roles: ["admin", "kepsek", "guru"],
  },
  {
    label: "Absen Guru",
    href: "/dashboard/absen/guru",
    icon: "Camera",
    roles: ["admin", "kepsek", "guru"],
  },
  {
    label: "Absen Siswa",
    href: "/dashboard/absen/siswa",
    icon: "ClipboardCheck",
    roles: ["admin", "kepsek", "guru"],
  },
  {
    label: "Jurnal Guru",
    href: "/dashboard/jurnal",
    icon: "BookOpen",
    roles: ["admin", "kepsek", "guru"],
  },
  {
    label: "Pengaturan",
    href: "/dashboard/settings",
    icon: "Settings",
    roles: ["admin", "kepsek"],
  },
];

export const ROLE_LABELS: Record<string, string> = {
  admin: "Administrator",
  kepsek: "Kepala Sekolah",
  guru: "Guru",
};

export const STATUS_ABSEN: Record<string, { label: string; color: string }> = {
  hadir: { label: "Hadir", color: "bg-green-100 text-green-700" },
  izin: { label: "Izin", color: "bg-yellow-100 text-yellow-700" },
  sakit: { label: "Sakit", color: "bg-blue-100 text-blue-700" },
  alpa: { label: "Alpa", color: "bg-red-100 text-red-700" },
};

export const STATUS_TENANT: Record<string, { label: string; color: string }> = {
  trial: { label: "Trial", color: "bg-orange-100 text-orange-700" },
  active: { label: "Aktif", color: "bg-green-100 text-green-700" },
  expired: { label: "Expired", color: "bg-red-100 text-red-700" },
};
