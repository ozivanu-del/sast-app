"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, MapPin, Clock, Check, Send, Edit3 } from "lucide-react";

interface AbsenGuruProps {}

export default function AbsenGuruPage() {
  const [step, setStep] = useState<"list" | "selfie" | "journal" | "done">("list");
  const [currentTime, setCurrentTime] = useState(new Date());
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [materi, setMateri] = useState("");
  const [target, setTarget] = useState("");
  const [metode, setMetode] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStep("selfie");
    } catch {
      alert("Tidak dapat mengakses kamera. Pastikan izin kamera diberikan.");
    }
  };

  const takePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        setPhoto(canvas.toDataURL("image/jpeg", 0.8));
      }
      stream?.getTracks().forEach((t) => t.stop());
      setStep("journal");
    }
  };

  const handleSubmit = () => {
    // Akan submit ke API
    stream?.getTracks().forEach((t) => t.stop());
    setStep("done");
  };

  const jadwalHariIni = [
    { id: 1, jamKe: 1, waktu: "07:00-07:45", mapel: "Matematika", kelas: "X RPL 1", status: "selesai" },
    { id: 2, jamKe: 2, waktu: "07:45-08:30", mapel: "Matematika", kelas: "X RPL 2", status: "aktif" },
    { id: 3, jamKe: 3, waktu: "08:30-09:15", mapel: "Matematika", kelas: "XI TKJ 1", status: "belum" },
    { id: 4, jamKe: 4, waktu: "09:15-10:00", mapel: "-", kelas: "-", status: "libur" },
    { id: 5, jamKe: 5, waktu: "10:15-11:00", mapel: "Matematika", kelas: "XII MM 1", status: "belum" },
  ];

  const selectedJadwal = jadwalHariIni.find((j) => j.status === "aktif");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Absen Guru</h1>
          <p className="text-gray-500">Selfie & absensi jam pelajaran</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">
            {currentTime.toLocaleTimeString("id-ID")}
          </p>
          <p className="text-sm text-gray-500">
            {currentTime.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
      </div>

      {/* List Jadwal Hari Ini */}
      {step === "list" && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Jadwal Hari Ini</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {jadwalHariIni.map((jadwal) => (
                  <div
                    key={jadwal.id}
                    className={`p-4 rounded-xl border-2 transition ${
                      jadwal.status === "aktif"
                        ? "border-blue-500 bg-blue-50"
                        : jadwal.status === "selesai"
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-bold">Jam {jadwal.jamKe}</span>
                      <Badge
                        variant={
                          jadwal.status === "aktif"
                            ? "info"
                            : jadwal.status === "selesai"
                            ? "success"
                            : "default"
                        }
                      >
                        {jadwal.status === "aktif"
                          ? "Sedang Berlangsung"
                          : jadwal.status === "selesai"
                          ? "Selesai"
                          : jadwal.status === "libur"
                          ? "Libur"
                          : "Belum Mulai"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{jadwal.waktu}</p>
                    <p className="font-medium">{jadwal.mapel}</p>
                    <p className="text-sm text-gray-500">{jadwal.kelas}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {selectedJadwal && (
            <Card className="border-blue-500">
              <CardHeader>
                <CardTitle className="text-blue-600">
                  Mulai Absen - Jam {selectedJadwal.jamKe}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">
                  {selectedJadwal.mapel} - {selectedJadwal.kelas} ({selectedJadwal.waktu})
                </p>
                <Button onClick={startCamera} className="w-full md:w-auto">
                  <Camera className="w-4 h-4 mr-2" />
                  Mulai & Ambil Selfie
                </Button>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* Selfie Step */}
      {step === "selfie" && (
        <Card>
          <CardHeader>
            <CardTitle>Ambil Selfie dengan Siswa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-w-md mx-auto space-y-4">
              <div className="relative rounded-xl overflow-hidden bg-black aspect-[4/3]">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="w-4 h-4" />
                <span>GPS: Lokasi terdeteksi (opsional)</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Waktu: {currentTime.toLocaleTimeString("id-ID")}</span>
              </div>

              <Button onClick={takePhoto} className="w-full" size="lg">
                <Camera className="w-5 h-5 mr-2" />
                Ambil Selfie
              </Button>

              <Button variant="outline" onClick={() => { stream?.getTracks().forEach(t => t.stop()); setStep("list"); }} className="w-full">
                Batal
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Journal Step */}
      {step === "journal" && (
        <Card>
          <CardHeader>
            <CardTitle>Isi Jurnal Pembelajaran</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-w-lg mx-auto space-y-4">
              {photo && (
                <div className="rounded-xl overflow-hidden border">
                  <img src={photo} alt="Selfie" className="w-full" />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Materi Hari Ini
                </label>
                <textarea
                  value={materi}
                  onChange={(e) => setMateri(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  rows={3}
                  placeholder="Contoh: Persamaan Kuadrat - Rumus Diskriminan"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Target Pembelajaran
                </label>
                <textarea
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  rows={2}
                  placeholder="Contoh: Siswa mampu menghitung diskriminan"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Metode
                </label>
                <input
                  value={metode}
                  onChange={(e) => setMetode(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Contoh: Ceramah, Diskusi, Latihan Soal"
                />
              </div>

              <Button onClick={handleSubmit} className="w-full" size="lg">
                <Check className="w-5 h-5 mr-2" />
                Simpan Absen & Jurnal
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Done */}
      {step === "done" && (
        <Card className="max-w-md mx-auto">
          <CardContent className="py-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Absen Berhasil!</h2>
            <p className="text-gray-500 mb-4">
              Jam ke-{selectedJadwal?.jamKe} telah tercatat. Jurnal juga sudah tersimpan.
            </p>
            <p className="text-sm text-gray-400 mb-6">
              Anda bisa mengedit jurnal di akhir jam pelajaran.
            </p>
            <Button onClick={() => setStep("list")} className="w-full">
              Kembali ke Daftar Jadwal
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
