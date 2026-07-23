"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Edit, Trash2, Eye, Download } from "lucide-react";

const dataSiswa = [
  { id: 1, nisn: "0012345678", nama: "Ahmad Fauzi", kelas: "X RPL 1", status: "active", alpa: 8 },
  { id: 2, nisn: "0012345679", nama: "Budi Santoso", kelas: "X RPL 1", status: "active", alpa: 2 },
  { id: 3, nisn: "0012345680", nama: "Citra Dewi", kelas: "X RPL 2", status: "active", alpa: 5 },
  { id: 4, nisn: "0012345681", nama: "Dian Purnama", kelas: "XI TKJ 1", status: "active", alpa: 1 },
  { id: 5, nisn: "0012345682", nama: "Eka Putri", kelas: "XII MM 1", status: "inactive", alpa: 0 },
];

export default function SiswaPage() {
  const [search, setSearch] = useState("");

  const filtered = dataSiswa.filter((s) =>
    s.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Siswa</h1>
          <p className="text-gray-500">Kelola data siswa seluruh kelas</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Tambah Siswa
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Cari nama atau NISN..."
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
                <TableHead>NISN</TableHead>
                <TableHead>Nama Siswa</TableHead>
                <TableHead>Kelas</TableHead>
                <TableHead>Total Alpa</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((siswa, i) => (
                <TableRow key={siswa.id}>
                  <TableCell>{i + 1}</TableCell>
                  <TableCell>{siswa.nisn}</TableCell>
                  <TableCell className="font-medium">{siswa.nama}</TableCell>
                  <TableCell>{siswa.kelas}</TableCell>
                  <TableCell>
                    <span className={siswa.alpa > 3 ? "text-red-600 font-medium" : ""}>
                      {siswa.alpa}x
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={siswa.status === "active" ? "success" : "danger"}>
                      {siswa.status === "active" ? "Aktif" : "Lulus"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="w-4 h-4" />
                      </Button>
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
