"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Settings, Save, Building, Users, CreditCard, Bell } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pengaturan</h1>
        <p className="text-gray-500">Kelola pengaturan sekolah</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profil Sekolah */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="w-5 h-5" />
              Profil Sekolah
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Sekolah</label>
              <Input defaultValue="SMKN 1 Jakarta" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jenjang</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>SD</option>
                <option>SMP</option>
                <option selected>SMA</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
              <Input defaultValue="Jl. Pendidikan No. 123, Jakarta" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telepon</label>
              <Input defaultValue="021-1234567" />
            </div>
            <Button>
              <Save className="w-4 h-4 mr-2" />
              Simpan Profil
            </Button>
          </CardContent>
        </Card>

        {/* Info Langganan */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Info Langganan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Status</span>
                <Badge variant="warning">Trial</Badge>
              </div>
              <p className="text-sm text-gray-600">
                Masa trial berakhir: <strong>23 Agustus 2026</strong>
              </p>
              <p className="text-xs text-gray-500 mt-1">Sisa 31 hari</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Paket</span>
                <span className="text-sm">Basic (s/d 200 siswa)</span>
              </div>
              <p className="text-sm text-gray-600">
                Harga: <strong>Rp 275.000/tahun</strong>
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Jumlah Siswa</span>
                <span className="text-sm font-medium">320 siswa</span>
              </div>
              <p className="text-xs text-gray-500">
                Paket Pro diperlukan (Rp 375.000/tahun)
              </p>
            </div>
            <Button className="w-full">
              Upgrade ke Pro
            </Button>
          </CardContent>
        </Card>

        {/* WhatsApp Notification */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifikasi WhatsApp
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                API URL
              </label>
              <Input placeholder="https://your-whatsapp-api.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                API Key
              </label>
              <Input type="password" placeholder="Masukkan API key" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nomor WhatsApp Guru (opsional)
              </label>
              <Input placeholder="62812xxxxxxx" />
            </div>
            <Button>
              <Save className="w-4 h-4 mr-2" />
              Simpan Pengaturan
            </Button>
          </CardContent>
        </Card>

        {/* User Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Manajemen User
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-500">
              Kelola akses admin dan kepala sekolah
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Admin Utama</p>
                  <p className="text-xs text-gray-500">admin@sekolah.sch.id</p>
                </div>
                <Badge variant="info">Admin</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Kepala Sekolah</p>
                  <p className="text-xs text-gray-500">kepsek@sekolah.sch.id</p>
                </div>
                <Badge variant="info">Kepsek</Badge>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              + Tambah User
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
