"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Edit, Trash2, Users } from "lucide-react";

const dataKelas = [
  { id: 1, nama: "X RPL 1", wali: "Pak Budi", jenjang: "SMA", angkatan: "2026", jumlahSiswa: 36 },
  { id: 2, nama: "X RPL 2", wali: "Bu Ani", jenjang: "SMA", angkatan: "2026", jumlahSiswa: 34 },
  { id: 3, nama: "XI TKJ 1", wali: "Pak Deni", jenjang: "SMA", angkatan: "2025", jumlahSiswa: 32 },
  { id: 4, nama: "XII MM 1", wali: "Bu Sari", jenjang: "SMA", angkatan: "2024", jumlahSiswa: 30 },
  { id: 5, nama: "VII A", wali: "Pak Rudi", jenjang: "SMP", angkatan: "2026", jumlahSiswa: 28 },
];

export default function KelasPage() {
  const [search, setSearch] = useState("");

  const filtered = dataKelas.filter((k) =>
    k.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Kelas</h1>
          <p className="text-gray-500">Kelola data kelas dan wali kelas</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Tambah Kelas
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Cari nama kelas..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No</TableHead>
                <TableHead>Nama Kelas</TableHead>
                <TableHead>Wali Kelas</TableHead>
                <TableHead>Jenjang</TableHead>
                <TableHead>Angkatan</TableHead>
                <TableHead>Jumlah Siswa</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((kelas, i) => (
                <TableRow key={kelas.id}>
                  <TableCell>{i + 1}</TableCell>
                  <TableCell className="font-medium">{kelas.nama}</TableCell>
                  <TableCell>{kelas.wali}</TableCell>
                  <TableCell>
                    <Badge variant="info">{kelas.jenjang}</Badge>
                  </TableCell>
                  <TableCell>{kelas.angkatan}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-gray-400" />
                      {kelas.jumlahSiswa}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
