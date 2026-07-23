"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BookOpen, Edit3, Save, Clock, CheckCircle } from "lucide-react";

interface JurnalItem {
  id: number;
  tanggal: string;
  jamKe: number;
  kelas: string;
  mapel: string;
  materi: string;
  target: string;
  metode: string;
  kendala: string;
  tindakLanjut: string;
  status: "draft" | "completed";
}

export default function JurnalPage() {
  const [jurnalList, setJurnalList] = useState<JurnalItem[]>([
    {
      id: 1,
      tanggal: "2026-07-23",
      jamKe: 1,
      kelas: "X RPL 1",
      mapel: "Matematika",
      materi: "Persamaan Kuadrat",
      target: "Siswa mampu menghitung diskriminan",
      metode: "Ceramah, Diskusi",
      kendala: "",
      tindakLanjut: "PR hal 45",
      status: "completed",
    },
    {
      id: 2,
      tanggal: "2026-07-23",
      jamKe: 2,
      kelas: "X RPL 2",
      mapel: "Matematika",
      materi: "Persamaan Kuadrat",
      target: "Siswa mampu menghitung diskriminan",
      metode: "Ceramah, Latihan Soal",
      kendala: "",
      tindakLanjut: "",
      status: "draft",
    },
    {
      id: 3,
      tanggal: "2026-07-22",
      jamKe: 1,
      kelas: "X RPL 1",
      mapel: "Matematika",
      materi: "Fungsi Kuadrat",
      target: "Siswa memahami grafik fungsi kuadrat",
      metode: "Ceramah, Demonstrasi",
      kendala: "Beberapa siswa kurang fokus",
      tindakLanjut: "Review di awal jam berikutnya",
      status: "completed",
    },
  ]);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editKendala, setEditKendala] = useState("");
  const [editTindakLanjut, setEditTindakLanjut] = useState("");

  const startEdit = (jurnal: JurnalItem) => {
    setEditingId(jurnal.id);
    setEditKendala(jurnal.kendala);
    setEditTindakLanjut(jurnal.tindakLanjut);
  };

  const saveEdit = (id: number) => {
    setJurnalList((prev) =>
      prev.map((j) =>
        j.id === id
          ? { ...j, kendala: editKendala, tindakLanjut: editTindakLanjut, status: "completed" }
          : j
      )
    );
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jurnal Guru</h1>
          <p className="text-gray-500">Jurnal pembelajaran per pertemuan</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success">
            <CheckCircle className="w-3 h-3 mr-1" />
            {jurnalList.filter((j) => j.status === "completed").length} Terisi
          </Badge>
          <Badge variant="warning">
            <Edit3 className="w-3 h-3 mr-1" />
            {jurnalList.filter((j) => j.status === "draft").length} Draft
          </Badge>
        </div>
      </div>

      {/* Jurnal List */}
      <div className="space-y-4">
        {jurnalList.map((jurnal) => (
          <Card key={jurnal.id} className={jurnal.status === "draft" ? "border-yellow-300" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-blue-500" />
                  <div>
                    <CardTitle className="text-base">
                      {jurnal.mapel} - {jurnal.kelas}
                    </CardTitle>
                    <p className="text-sm text-gray-500">
                      {new Date(jurnal.tanggal).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} - Jam {jurnal.jamKe}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={jurnal.status === "completed" ? "success" : "warning"}>
                    {jurnal.status === "completed" ? "Selesai" : "Draft"}
                  </Badge>
                  {jurnal.status === "draft" && (
                    <Button variant="outline" size="sm" onClick={() => startEdit(jurnal)}>
                      <Edit3 className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase mb-1">Materi</p>
                  <p className="text-sm">{jurnal.materi}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase mb-1">Target</p>
                  <p className="text-sm">{jurnal.target}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase mb-1">Metode</p>
                  <p className="text-sm">{jurnal.metode}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase mb-1">Tindak Lanjut</p>
                  {editingId === jurnal.id ? (
                    <input
                      value={editTindakLanjut}
                      onChange={(e) => setEditTindakLanjut(e.target.value)}
                      className="w-full px-2 py-1 text-sm border rounded"
                      placeholder="Tindak lanjut..."
                    />
                  ) : (
                    <p className="text-sm">{jurnal.tindakLanjut || "-"}</p>
                  )}
                </div>
              </div>

              {editingId === jurnal.id && (
                <div className="mt-4 p-4 bg-yellow-50 rounded-lg space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">
                      Kendala (diisi di akhir jam)
                    </label>
                    <textarea
                      value={editKendala}
                      onChange={(e) => setEditKendala(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      rows={2}
                      placeholder="Apa kendala yang dihadapi hari ini?"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => saveEdit(jurnal.id)}>
                      <Save className="w-4 h-4 mr-1" />
                      Simpan
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                      Batal
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
