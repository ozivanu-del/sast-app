"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar, Clock, Edit, Trash2 } from "lucide-react";

const hariList = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const jadwalData = [
  { id: 1, hari: "Senin", jamKe: 1, waktu: "07:00-07:45", mapel: "Matematika", kelas: "X RPL 1", guru: "Pak Budi" },
  { id: 2, hari: "Senin", jamKe: 2, waktu: "07:45-08:30", mapel: "Matematika", kelas: "X RPL 2", guru: "Pak Budi" },
  { id: 3, hari: "Senin", jamKe: 3, waktu: "08:30-09:15", mapel: "Bahasa Indonesia", kelas: "XI TKJ 1", guru: "Bu Ani" },
  { id: 4, hari: "Selasa", jamKe: 1, waktu: "07:00-07:45", mapel: "IPA", kelas: "X MM 1", guru: "Pak Deni" },
  { id: 5, hari: "Selasa", jamKe: 2, waktu: "07:45-08:30", mapel: "Bahasa Inggris", kelas: "XII RPL 1", guru: "Bu Sari" },
  { id: 6, hari: "Rabu", jamKe: 1, waktu: "07:00-07:45", mapel: "Matematika", kelas: "X RPL 1", guru: "Pak Budi" },
  { id: 7, hari: "Rabu", jamKe: 3, waktu: "08:30-09:15", mapel: "IPS", kelas: "XII MM 1", guru: "Pak Rudi" },
  { id: 8, hari: "Kamis", jamKe: 1, waktu: "07:00-07:45", mapel: "PJOK", kelas: "VII A", guru: "Pak Andi" },
];

export default function JadwalPage() {
  const [selectedHari, setSelectedHari] = useState("Senin");

  const filteredJadwal = jadwalData.filter((j) => j.hari === selectedHari);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jadwal Mengajar</h1>
          <p className="text-gray-500">Jadwal mengajar 1 semester</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Tambah Jadwal
        </Button>
      </div>

      {/* Filter Hari */}
      <div className="flex gap-2 flex-wrap">
        {hariList.map((hari) => (
          <Button
            key={hari}
            variant={selectedHari === hari ? "default" : "outline"}
            onClick={() => setSelectedHari(hari)}
          >
            <Calendar className="w-4 h-4 mr-2" />
            {hari}
          </Button>
        ))}
      </div>

      {/* Jadwal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredJadwal.map((jadwal) => (
          <Card key={jadwal.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  Jam {jadwal.jamKe}
                </CardTitle>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">{jadwal.waktu}</span>
                </div>
                <div>
                  <Badge variant="info">{jadwal.mapel}</Badge>
                </div>
                <p className="text-sm text-gray-600">Kelas: {jadwal.kelas}</p>
                <p className="text-sm text-gray-600">Guru: {jadwal.guru}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredJadwal.length === 0 && (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            Tidak ada jadwal untuk hari {selectedHari}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
