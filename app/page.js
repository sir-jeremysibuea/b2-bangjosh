"use client"
import Image from "next/image"
import { useState } from "react"

export default function Home() {
  const menuItems = [
    { nama: "B2 Rica", harga: "Rp 22.500", img: "/menu/B2 RICA.png" },
    { nama: "B2 Panggang", harga: "Rp 22.500", img: "/menu/B2 PANGGANG.png" },
    { nama: "B2 Goreng", harga: "Rp 22.500", img: "/menu/B2 GORENG.png" },
    { nama: "B2 Kecap", harga: "Rp 22.500", img: "/menu/B2 KECAP.png" },
    { nama: "Sate B2", harga: "Rp 7.000/tusuk", img: "/menu/B2 SATE.png" },
    { nama: "Sop B2", harga: "Rp 12.500", img: "/menu/B2 SOP.png" }
  ]

  // state untuk modal
  const [selectedMap, setSelectedMap] = useState(null)

  return (
    <div className="min-h-screen bg-red-800 text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 shadow-lg bg-red-900">
        <div className="flex items-center space-x-4">
          <Image src="/logo.png" alt="B2 Bang Josh" width={60} height={60} className="rounded-full" />
          <h1 className="text-2xl font-bold">Lapak B2 Bang Josh</h1>
        </div>
        <nav className="space-x-6">
          <a href="#menu" className="hover:underline">Menu & Harga</a>
          <a href="#kontak" className="hover:underline">Kontak</a>
          <a href="#peta" className="hover:underline">Lokasi</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-16 bg-red-700">
        <h2 className="text-4xl font-bold mb-4">
          Selamat Datang di Lapak B2 Bang Josh
        </h2>
        <p className="text-lg">House of Non Halal Foods • Nikmati Kelezatan B2 Terbaik di Kota</p>
      </section>

      {/* Menu & Harga */}
      <section id="menu" className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Menu & Harga</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, idx) => (
            <div key={idx} className="bg-red-900 rounded-xl shadow-lg p-4 text-center">
              <Image src={item.img} alt={item.nama} width={300} height={200} className="mx-auto rounded-lg mb-4" />
              <h3 className="text-xl font-semibold mb-2">{item.nama}</h3>
              <p className="text-lg">{item.harga}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Kontak */}
      <section id="kontak" className="py-16 px-6 bg-red-900">
        <h2 className="text-3xl font-bold text-center mb-8">Kontak</h2>
        <div className="text-center space-y-4">
          <p>📞 0815-7578-9565</p>
          <p>📍 Jl. Adi Sucipto N0.68, samping Kimia Farma persis</p>
        </div>
      </section>

      {/* Lokasi (Denah) */}
      <section id="peta" className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Lokasi Kami</h2>
        <div className="grid md:grid-cols-2 gap-8 justify-center">
          <div className="text-center">
            <h3 className="mb-4 font-semibold">G-Maps</h3>
            <Image 
              src="/menu/1XXX.png" 
              alt="Denah Lokasi 1" 
              width={500} 
              height={350} 
              className="rounded-lg shadow-lg mx-auto cursor-pointer hover:opacity-80"
              onClick={() => setSelectedMap("/menu/1XXX.png")}
            />
          </div>
          <div className="text-center">
            <h3 className="mb-4 font-semibold">Disini nih...</h3>
            <Image 
              src="/menu/2XXX.png"
alt="Denah Lokasi 2" 
              width={500} 
              height={350} 
              className="rounded-lg shadow-lg mx-auto cursor-pointer hover:opacity-80"
              onClick={() => setSelectedMap("/menu/2XXX.png")}
            />
          </div>
        </div>
      </section>

      {/* Modal untuk gambar besar */}
      {selectedMap && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setSelectedMap(null)}
        >
          <div className="relative">
            <Image 
              src={selectedMap} 
              alt="Denah Lokasi" 
              width={900} 
              height={600} 
              className="rounded-lg shadow-2xl"
            />
            <button 
              className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-lg shadow hover:bg-red-800"
              onClick={() => setSelectedMap(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-red-950 text-center py-6">
        <p>© 2025 Lapak B2 Bang Josh. All Rights Reserved.</p>
      </footer>
    </div>
  )
}