"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react";

const dataGuru = [
  { id: 1, nama: "Budi Santoso", email: "budi@sekolah.sch.id", mapel: "Matematika", status: "active" },
  { id: 2, nama: "Ani Wijaya", email: "ani@sekolah.sch.id", mapel: "Bahasa Indonesia", status: "active" },
  { id: 3, nama: "Deni Kurniawan", email: "deni@sekolah.sch.id", mapel: "IPA", status: "active" },
  { id: 4, nama: "Sari Dewi", email: "sari@sekolah.sch.id", mapel: "Bahasa Inggris", status: "active" },
  { id: 5, nama: "Rudi Hartono", email: "rudi@sekolah.sch.id", mapel: "IPS", status: "inactive" },
];

export default function GuruPage() {
  const [search, setSearch] = useState("");

  const filtered = dataGuru.filter((g) =>
    g.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Guru</h1>
          <p className="text-gray-500">Kelola data guru mengajar</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Tambah Guru
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Cari nama guru..."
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
                <TableHead>Nama Guru</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Mata Pelajaran</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((guru, i) => (
                <TableRow key={guru.id}>
                  <TableCell>{i + 1}</TableCell>
                  <TableCell className="font-medium">{guru.nama}</TableCell>
                  <TableCell>{guru.email}</TableCell>
                  <TableCell>{guru.mapel}</TableCell>
                  <TableCell>
                    <Badge variant={guru.status === "active" ? "success" : "danger"}>
                      {guru.status === "active" ? "Aktif" : "Nonaktif"}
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
