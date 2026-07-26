"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [nama, setNama] = useState("");
  const [pesan, setPesan] = useState("");
  const [daftarPesan, setDaftarPesan] = useState<{id: number, nama: string, pesan: string, tanggal: string}[]>([]);

  useEffect(() => {
    const dataTersimpan = localStorage.getItem("dataBukuTamu");
    if (dataTersimpan) {
      setDaftarPesan(JSON.parse(dataTersimpan));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nama || !pesan) {
      alert("Eh, Nama dan Pesan harus diisi dulu ya bro!");
      return;
    }

    // Mengatur format tanggal: Tanggal Bulan(Nama) Tahun Jam:Menit
    const opsiFormat: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    
    // Hasilnya akan berbentuk seperti: "26 Juli 2026, 20.50"
    const tanggalSekarang = new Date().toLocaleString("id-ID", opsiFormat);
    
    const pesanBaru = { 
      id: Date.now(), 
      nama, 
      pesan,
      tanggal: tanggalSekarang
    };
    
    const daftarBaru = [...daftarPesan, pesanBaru];
    setDaftarPesan(daftarBaru);
    localStorage.setItem("dataBukuTamu", JSON.stringify(daftarBaru));

    setNama("");
    setPesan("");
  };

  const hapusPesan = (idHapus: number) => {
    const daftarBaru = daftarPesan.filter((item) => item.id !== idHapus);
    setDaftarPesan(daftarBaru);
    localStorage.setItem("dataBukuTamu", JSON.stringify(daftarBaru));
  };

  return (
    <main className="flex min-h-screen flex-col items-center py-10 bg-gray-100 p-4">
      <div className="w-full max-w-lg">
        
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            Buku Tamu
          </h1>
          <p className="text-gray-700 text-center mb-8 text-sm">
            Silakan tinggalkan jejak dan pesan di sini!
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Nama
              </label>
              <input 
                type="text" 
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="w-full text-gray-900 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400"
                placeholder="Masukkan nama kamu"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Pesan
              </label>
              <textarea 
                rows={4}
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                className="w-full text-gray-900 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none placeholder:text-gray-400"
                placeholder="Tulis pesan atau kesanmu..."
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold rounded-lg px-4 py-3 hover:bg-blue-700 transition duration-200 shadow-md"
            >
              Kirim Pesan
            </button>
          </form>
        </div>

        <div className="space-y-4">
          {daftarPesan.length > 0 && (
            <h2 className="text-xl font-bold text-gray-800 px-2">
              Pesan Masuk ({daftarPesan.length})
            </h2>
          )}
          
          {daftarPesan.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-blue-500 relative group">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{item.nama}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{item.tanggal}</p>
                </div>
                
                <button 
                  onClick={() => hapusPesan(item.id)}
                  className="text-red-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity hover:underline"
                >
                  Hapus
                </button>
              </div>
              <p className="text-gray-700 mt-3">{item.pesan}</p>
            </div>
          ))}
        </div>
        
      </div>
    </main>
  );
}