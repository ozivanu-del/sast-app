import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

// ============================================
// TENANTS (Sekolah)
// ============================================
export const tenants = sqliteTable("tenants", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  namaSekolah: text("nama_sekolah").notNull(),
  jenjang: text("jenjang").notNull(), // SD, SMP, SMA
  logoUrl: text("logo_url"),
  status: text("status").notNull().default("trial"), // trial, active, expired
  trialEndsAt: text("trial_ends_at"),
  plan: text("plan").notNull().default("basic"), // basic, pro
  jumlahSiswa: integer("jumlah_siswa").default(0),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

// ============================================
// USERS (Admin, Kepala Sekolah, Guru)
// ============================================
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  email: text("email").notNull(),
  password: text("password").notNull(), // bcrypt hashed
  namaLengkap: text("nama_lengkap").notNull(),
  role: text("role").notNull().default("guru"), // admin, kepsek, guru
  fotoUrl: text("foto_url"),
  noWhatsapp: text("no_whatsapp"),
  isActive: integer("is_active").notNull().default(1),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

// ============================================
// KELAS
// ============================================
export const kelas = sqliteTable("kelas", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  namaKelas: text("nama_kelas").notNull(), // contoh: X RPL 1
  waliKelasId: integer("wali_kelas_id").references(() => users.id),
  jenjang: text("jenjang").notNull(), // SD, SMP, SMA
  angkatan: text("angkatan").notNull(), // 2026
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

// ============================================
// SISWA
// ============================================
export const siswa = sqliteTable("siswa", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  nisn: text("nisn"),
  namaLengkap: text("nama_lengkap").notNull(),
  kelasId: integer("kelas_id").notNull().references(() => kelas.id),
  fotoUrl: text("foto_url"),
  noWhatsapp: text("no_whatsapp"), // nomor ortu
  status: text("status").notNull().default("active"), // active, inactive
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

// ============================================
// MATA PELAJARAN
// ============================================
export const mapel = sqliteTable("mapel", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  namaMapel: text("nama_mapel").notNull(),
  kodeMapel: text("kode_mapel"),
  jenjang: text("jenjang").notNull(), // SD, SMP, SMA, ALL
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

// ============================================
// JADWAL MENGAJAR (1 Semester)
// ============================================
export const jadwalMengajar = sqliteTable("jadwal_mengajar", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  guruId: integer("guru_id").notNull().references(() => users.id),
  mapelId: integer("mapel_id").notNull().references(() => mapel.id),
  kelasId: integer("kelas_id").notNull().references(() => kelas.id),
  hari: text("hari").notNull(), // Senin, Selasa, Rabu, Kamis, Jumat, Sabtu
  jamMulai: text("jam_mulai").notNull(), // 07:00
  jamSelesai: text("jam_selesai").notNull(), // 07:45
  jamKe: integer("jam_ke").notNull(), // 1, 2, 3, ...
  semester: text("semester").notNull(), // 2026-1, 2026-2
  aktif: integer("aktif").notNull().default(1),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

// ============================================
// ABSEN GURU
// ============================================
export const absenGuru = sqliteTable("absen_guru", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  guruId: integer("guru_id").notNull().references(() => users.id),
  jadwalId: integer("jadwal_id").notNull().references(() => jadwalMengajar.id),
  tanggal: text("tanggal").notNull(), // 2026-07-23
  jamMasuk: text("jam_masuk"), // 2026-07-23T07:00:00
  jamKeluar: text("jam_keluar"), // 2026-07-23T07:45:00
  fotoSelfie: text("foto_selfie"), // path ke foto di R2
  gpsLat: real("gps_lat"),
  gpsLong: real("gps_long"),
  status: text("status").notNull().default("hadir"), // hadir, izin, sakit, alpa
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

// ============================================
// JURNAL GURU
// ============================================
export const jurnalGuru = sqliteTable("jurnal_guru", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  guruId: integer("guru_id").notNull().references(() => users.id),
  jadwalId: integer("jadwal_id").notNull().references(() => jadwalMengajar.id),
  tanggal: text("tanggal").notNull(),
  materi: text("materi"), // materi hari ini
  target: text("target"), // target pembelajaran
  metode: text("metode"), // ceramah, diskusi, praktik
  kendala: text("kendala"), // optional, diisi akhir jam
  tindakLanjut: text("tindak_lanjut"), // PR, review, dll
  jamMulai: text("jam_mulai"),
  jamSelesai: text("jam_selesai"),
  mingguKe: integer("minggu_ke"), // 1-18 minggu dalam semester
  status: text("status").notNull().default("draft"), // draft, completed
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
  updatedAt: text("updated_at"),
});

// ============================================
// ABSEN SISWA
// ============================================
export const absenSiswa = sqliteTable("absen_siswa", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  siswaId: integer("siswa_id").notNull().references(() => siswa.id),
  jadwalId: integer("jadwal_id").notNull().references(() => jadwalMengajar.id),
  tanggal: text("tanggal").notNull(),
  status: text("status").notNull().default("hadir"), // hadir, izin, sakit, alpa
  keterangan: text("keterangan"), // keterangan izin/sakit
  createdBy: integer("created_by").references(() => users.id),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

// ============================================
// PERANGKAT PEMBELAJARAN
// ============================================
export const perangkatPembelajaran = sqliteTable("perangkat_pembelajaran", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id),
  guruId: integer("guru_id").notNull().references(() => users.id),
  mapelId: integer("mapel_id").notNull().references(() => mapel.id),
  kelasId: integer("kelas_id").notNull().references(() => kelas.id),
  jenis: text("jenis").notNull(), // RPP, Silabus, ADM
  judul: text("judul"),
  fileUrl: text("file_url"),
  mingguKe: integer("minggu_ke"), // 1-18
  semester: text("semester"),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});
