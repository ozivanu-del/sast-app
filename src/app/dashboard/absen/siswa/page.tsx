"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, Save, Clock, Users } from "lucide-react";

interface SiswaAbsen {
  id: number;
  nama: string;
  status: "hadir" | "izin" | "sakit" | "alpa";
  keterangan: string;
}

export default function AbsenSiswaPage() {
  const [selectedKelas, setSelectedKelas] = useState("X RPL 1");
  const [selectedJam, setSelectedJam] = useState(2);

  const [siswaList, setSiswaList] = useState<SiswaAbsen[]>([
    { id: 1, nama: "Ahmad Fauzi", status: "hadir", keterangan: "" },
    { id: 2, nama: "Budi Santoso", status: "hadir", keterangan: "" },
    { id: 3, nama: "Citra Dewi", status: "alpa", keterangan: "" },
    { id: 4, nama: "Dian Purnama", status: "izin", keterangan: "Sakit flu" },
    { id: 5, nama: "Eka Putri", status: "hadir", keterangan: "" },
    { id: 6, nama: "Fajar Nugroho", status: "hadir", keterangan: "" },
    { id: 7, nama: "Gita Puspita", status: "sakit", keterangan: "Demam" },
    { id: 8, nama: "Hendra Wijaya", status: "hadir", keterangan: "" },
  ]);

  const updateStatus = (id: number, status: SiswaAbsen["status"]) => {
    setSiswaList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  const markAllHadir = () => {
    setSiswaList((prev) => prev.map((s) => ({ ...s, status: "hadir" as const })));
  };

  const stats = {
    hadir: siswaList.filter((s) => s.status === "hadir").length,
    izin: siswaList.filter((s) => s.status === "izin").length,
    sakit: siswaList.filter((s) => s.status === "sakit").length,
    alpa: siswaList.filter((s) => s.status === "alpa").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Absen Siswa</h1>
          <p className="text-gray-500">Daftar hadir siswa per kelas dan jam pelajaran</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option>X RPL 1</option>
            <option>X RPL 2</option>
            <option>XI TKJ 1</option>
            <option>XII MM 1</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Jam Ke</label>
          <select
            value={selectedJam}
            onChange={(e) => setSelectedJam(Number(e.target.value))}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((j) => (
              <option key={j} value={j}>Jam {j}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="py-4 text-center">
            <p className="text-3xl font-bold text-green-600">{stats.hadir}</p>
            <p className="text-sm text-gray-500">Hadir</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4 text-center">
            <p className="text-3xl font-bold text-yellow-600">{stats.izin}</p>
            <p className="text-sm text-gray-500">Izin</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4 text-center">
            <p className="text-3xl font-bold text-blue-600">{stats.sakit}</p>
            <p className="text-sm text-gray-500">Sakit</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4 text-center">
            <p className="text-3xl font-bold text-red-600">{stats.alpa}</p>
            <p className="text-sm text-gray-500">Alpa</p>
          </CardContent>
        </Card>
      </div>

      {/* Daftar Hadir */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Daftar Hadir - {selectedKelas} (Jam {selectedJam})
            </CardTitle>
            <Button variant="outline" onClick={markAllHadir}>
              Centang Semua Hadir
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No</TableHead>
                <TableHead>Nama Siswa</TableHead>
                <TableHead className="text-center">Hadir</TableHead>
                <TableHead className="text-center">Izin</TableHead>
                <TableHead className="text-center">Sakit</TableHead>
                <TableHead className="text-center">Alpa</TableHead>
                <TableHead>Keterangan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {siswaList.map((siswa, i) => (
                <TableRow key={siswa.id}>
                  <TableCell>{i + 1}</TableCell>
                  <TableCell className="font-medium">{siswa.nama}</TableCell>
                  <TableCell className="text-center">
                    <button
                      onClick={() => updateStatus(siswa.id, "hadir")}
                      className={`p-2 rounded-lg transition ${
                        siswa.status === "hadir"
                          ? "bg-green-100 text-green-600"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      <Check className="w-5 h-5" />
                    </button>
                  </TableCell>
                  <TableCell className="text-center">
                    <button
                      onClick={() => updateStatus(siswa.id, "izin")}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                        siswa.status === "izin"
                          ? "bg-yellow-100 text-yellow-700"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      Izin
                    </button>
                  </TableCell>
                  <TableCell className="text-center">
                    <button
                      onClick={() => updateStatus(siswa.id, "sakit")}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                        siswa.status === "sakit"
                          ? "bg-blue-100 text-blue-700"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      Sakit
                    </button>
                  </TableCell>
                  <TableCell className="text-center">
                    <button
                      onClick={() => updateStatus(siswa.id, "alpa")}
                      className={`p-2 rounded-lg transition ${
                        siswa.status === "alpa"
                          ? "bg-red-100 text-red-600"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </TableCell>
                  <TableCell>
                    <input
                      type="text"
                      value={siswa.keterangan}
                      onChange={(e) =>
                        setSiswaList((prev) =>
                          prev.map((s) =>
                            s.id === siswa.id ? { ...s, keterangan: e.target.value } : s
                          )
                        )
                      }
                      className="w-full px-2 py-1 text-sm border border-gray-200 rounded"
                      placeholder="Keterangan..."
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="mt-4 flex justify-end">
            <Button>
              <Save className="w-4 h-4 mr-2" />
              Simpan Daftar Hadir
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
