"use client";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500">Ringkasan aktivitas hari ini</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Tambah Data
        </button>
      </div>

      {/* Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-sm text-gray-500">Pengguna</p>
          <h2 className="text-2xl font-bold text-gray-800">1.245</h2>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-sm text-gray-500">Transaksi</p>
          <h2 className="text-2xl font-bold text-gray-800">328</h2>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-sm text-gray-500">Pendapatan</p>
          <h2 className="text-2xl font-bold text-gray-800">Rp 12.500.000</h2>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-sm text-gray-500">Aktivitas</p>
          <h2 className="text-2xl font-bold text-gray-800">89%</h2>
        </div>
      </div>

      {/* Konten */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Statistik Bulanan</h3>
          <div className="h-64 flex items-center justify-center border border-dashed rounded-xl text-gray-400">
            Grafik akan ditampilkan di sini
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Aktivitas Terbaru</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between">
              <span>Login pengguna baru</span>
              <span className="text-gray-400">2 menit lalu</span>
            </li>
            <li className="flex justify-between">
              <span>Transaksi berhasil</span>
              <span className="text-gray-400">10 menit lalu</span>
            </li>
            <li className="flex justify-between">
              <span>Update data produk</span>
              <span className="text-gray-400">1 jam lalu</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
