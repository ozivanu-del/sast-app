"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  GraduationCap,
  BookOpen,
  AlertTriangle,
  TrendingUp,
  Clock,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Selamat datang di SAST - Pantauan Hari Ini</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Guru */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-5 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-shadow">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-6 -mt-6" />
          <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/5 rounded-full -ml-4 -mb-4" />
          <Users className="w-8 h-8 mb-3 text-blue-100" />
          <p className="text-3xl font-bold">30</p>
          <p className="text-sm text-blue-100">Total Guru</p>
          <p className="text-xs text-blue-200 mt-1">28 hadir hari ini</p>
        </div>

        {/* Siswa */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-5 text-white shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 transition-shadow">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-6 -mt-6" />
          <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/5 rounded-full -ml-4 -mb-4" />
          <GraduationCap className="w-8 h-8 mb-3 text-emerald-100" />
          <p className="text-3xl font-bold">480</p>
          <p className="text-sm text-emerald-100">Total Siswa</p>
          <p className="text-xs text-emerald-200 mt-1">450 hadir hari ini</p>
        </div>

        {/* Jam Pelajaran */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 p-5 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-shadow">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-6 -mt-6" />
          <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/5 rounded-full -ml-4 -mb-4" />
          <Clock className="w-8 h-8 mb-3 text-purple-100" />
          <p className="text-3xl font-bold">8</p>
          <p className="text-sm text-purple-100">Jam Pelajaran</p>
          <p className="text-xs text-purple-200 mt-1">3 selesai, 5 belum</p>
        </div>

        {/* Alpa */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-500 to-rose-600 p-5 text-white shadow-lg shadow-rose-500/25 hover:shadow-xl hover:shadow-rose-500/30 transition-shadow">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-6 -mt-6" />
          <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/5 rounded-full -ml-4 -mb-4" />
          <AlertTriangle className="w-8 h-8 mb-3 text-rose-100" />
          <p className="text-3xl font-bold">30</p>
          <p className="text-sm text-rose-100">Siswa Alpa</p>
          <p className="text-xs text-rose-200 mt-1">6.25% dari total siswa</p>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Jam Pelajaran Hari Ini */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-white" />
              </div>
              Jam Pelajaran Hari Ini
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3">
              {[
                { jam: 1, waktu: "07:00 - 07:45", status: "selesai", mapel: "Matematika", kelas: "X RPL 1" },
                { jam: 2, waktu: "07:45 - 08:30", status: "selesai", mapel: "Matematika", kelas: "X RPL 2" },
                { jam: 3, waktu: "08:30 - 09:15", status: "aktif", mapel: "Bahasa Indonesia", kelas: "XI TKJ 1" },
                { jam: 4, waktu: "09:15 - 10:00", status: "belum", mapel: "IPA", kelas: "X MM 1" },
                { jam: 5, waktu: "10:15 - 11:00", status: "belum", mapel: "Bahasa Inggris", kelas: "XII RPL 1" },
              ].map((item) => (
                <div
                  key={item.jam}
                  className={`flex items-center justify-between p-3 rounded-xl transition ${
                    item.status === "aktif"
                      ? "bg-blue-50 border-2 border-blue-400 shadow-sm"
                      : item.status === "selesai"
                      ? "bg-green-50 border border-green-200"
                      : "bg-gray-50 border border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shadow-md ${
                        item.status === "selesai"
                          ? "bg-gradient-to-br from-green-400 to-green-500"
                          : item.status === "aktif"
                          ? "bg-gradient-to-br from-blue-400 to-blue-500 animate-pulse"
                          : "bg-gradient-to-br from-gray-300 to-gray-400"
                      }`}
                    >
                      {item.jam}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{item.mapel}</p>
                      <p className="text-xs text-gray-500">{item.kelas}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{item.waktu}</p>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        item.status === "selesai"
                          ? "bg-green-100 text-green-700"
                          : item.status === "aktif"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {item.status === "selesai"
                        ? "Selesai"
                        : item.status === "aktif"
                        ? "Berlangsung"
                        : "Belum"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Mapel dengan Absensi Tertinggi */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-rose-50 to-orange-50 border-b border-rose-100">
            <CardTitle className="flex items-center gap-2 text-rose-900">
              <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              Mapel Absensi Tertinggi
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              {[
                { mapel: "Matematika", alpa: 12, persen: 100 },
                { mapel: "Bahasa Indonesia", alpa: 10, persen: 83 },
                { mapel: "IPA", alpa: 8, persen: 67 },
                { mapel: "IPS", alpa: 6, persen: 50 },
                { mapel: "PJOK", alpa: 4, persen: 33 },
              ].map((item, i) => (
                <div key={item.mapel} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white ${
                        i === 0 ? "bg-red-500" : i === 1 ? "bg-orange-400" : i === 2 ? "bg-yellow-400" : "bg-gray-400"
                      }`}>
                        {i + 1}
                      </span>
                      {item.mapel}
                    </span>
                    <span className="text-sm font-bold text-rose-600">{item.alpa} siswa</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-500 ${
                        item.persen >= 80
                          ? "bg-gradient-to-r from-red-400 to-red-500"
                          : item.persen >= 60
                          ? "bg-gradient-to-r from-orange-400 to-orange-500"
                          : "bg-gradient-to-r from-yellow-400 to-yellow-500"
                      }`}
                      style={{ width: `${item.persen}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Siswa Sering Bolos */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-amber-50 to-yellow-50 border-b border-amber-100">
            <CardTitle className="flex items-center gap-2 text-amber-900">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-white" />
              </div>
              Siswa Sering Bolos
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3">
              {[
                { nama: "Ahmad Fauzi", kelas: "X RPL 1", alpa: 8 },
                { nama: "Budi Santoso", kelas: "XII TKJ 1", alpa: 6 },
                { nama: "Citra Dewi", kelas: "XI MM 2", alpa: 5 },
                { nama: "Dian Purnama", kelas: "X RPL 2", alpa: 4 },
                { nama: "Eka Putri", kelas: "XII RPL 1", alpa: 3 },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-3 rounded-xl border transition ${
                    i === 0
                      ? "bg-red-50 border-red-200"
                      : i === 1
                      ? "bg-orange-50 border-orange-200"
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md ${
                        i === 0
                          ? "bg-gradient-to-br from-red-400 to-red-500"
                          : i === 1
                          ? "bg-gradient-to-br from-orange-400 to-orange-500"
                          : "bg-gradient-to-br from-gray-400 to-gray-500"
                      }`}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{item.nama}</p>
                      <p className="text-xs text-gray-500">{item.kelas}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-red-600 bg-red-100 px-2.5 py-1 rounded-full">
                      {item.alpa}x alpa
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Progres Jurnal Guru */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100">
            <CardTitle className="flex items-center gap-2 text-emerald-900">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              Progres Jurnal Guru
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              {[
                { nama: "Pak Budi", mapel: "Matematika", persen: 90 },
                { nama: "Bu Ani", mapel: "Bahasa Indonesia", persen: 75 },
                { nama: "Pak Deni", mapel: "IPA", persen: 60 },
                { nama: "Bu Sari", mapel: "Bahasa Inggris", persen: 45 },
                { nama: "Pak Rudi", mapel: "IPS", persen: 30 },
              ].map((item) => (
                <div key={item.nama} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">{item.nama}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{item.mapel}</span>
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          item.persen >= 70
                            ? "bg-emerald-100 text-emerald-700"
                            : item.persen >= 50
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.persen}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-500 ${
                        item.persen >= 70
                          ? "bg-gradient-to-r from-emerald-400 to-emerald-500"
                          : item.persen >= 50
                          ? "bg-gradient-to-r from-yellow-400 to-yellow-500"
                          : "bg-gradient-to-r from-red-400 to-red-500"
                      }`}
                      style={{ width: `${item.persen}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
