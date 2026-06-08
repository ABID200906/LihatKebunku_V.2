import React from 'react';
import { SystemMetrics, ControlsState, NotificationItem } from '../types';
import { 
  Thermometer, 
  Droplet, 
  Waves, 
  Filter, 
  Activity, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Award,
  Leaf,
  Fish
} from 'lucide-react';

interface BerandaViewProps {
  metrics: SystemMetrics;
  controls: ControlsState;
  notifications: NotificationItem[];
  onNavigate: (tab: string) => void;
  firebaseError?: string | null;
}

export default function BerandaView({ metrics, controls, notifications, onNavigate, firebaseError }: BerandaViewProps) {
  // Check if metrics are safe
  const isTempSafe = metrics.waterTemp >= 24 && metrics.waterTemp <= 30;
  const isPhSafe = metrics.phLevel >= 6.5 && metrics.phLevel <= 7.5;
  const isLevelSafe = metrics.waterLevel >= 70;
  const isHumiditySafe = metrics.humidity >= 50 && metrics.humidity <= 85;

  const warningCount = notifications.filter(n => !n.read && n.type === 'warning').length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner - Desktop only */}
      <div className="hidden md:block bg-gradient-to-br from-emerald-900 to-emerald-800 text-white p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden">
        {/* Abstract leafy circles background */}
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 rounded-full bg-emerald-700/20 blur-2xl"></div>
        <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-emerald-900/40 blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/30">
              Sistem Aktif & Terhubung
            </span>
            <h1 className="text-2xl md:text-3xl font-black mt-2 tracking-tight">Halo, Pekebun Lestari!</h1>
            <p className="text-emerald-100 text-sm mt-1 max-w-xl">
              Kebun aquaponics pintar Anda berjalan optimal. Aliran air bersirkulasi dengan lancar, membawa nutrisi kaya nitrat untuk sayuran organik Anda.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button 
              onClick={() => onNavigate('kontrol')}
              className="bg-white text-emerald-900 hover:bg-emerald-50 active:scale-95 transition-all text-xs font-bold px-4 py-2.5 rounded-full cursor-pointer"
            >
              Ubah Pompa & Gizi
            </button>
            <button 
              onClick={() => onNavigate('ai')}
              className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 transition-all text-xs font-bold px-4 py-2.5 rounded-full text-white cursor-pointer"
            >
              Tanya AI Kebun
            </button>
          </div>
        </div>
      </div>

      {/* Simplified Welcome for Mobile - directly presents dashboard data */}
      <div className="md:hidden flex items-center justify-between bg-white border border-emerald-100 p-4 rounded-2xl shadow-sm">
        <div>
          <span className="text-[10px] text-emerald-600 font-extrabold uppercase tracking-widest block">LihatKebunku IoT</span>
          <h1 className="text-base font-black text-emerald-950">Halo, Pekebun Lestari! 👋</h1>
        </div>
        <div className="flex gap-1.5 shrink-0">
          <button 
            onClick={() => onNavigate('ai')}
            className="bg-emerald-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-full cursor-pointer active:scale-95 transition-all"
            title="Tanya AI"
          >
            AI Kebun
          </button>
        </div>
      </div>

      {/* Firebase Permission Denied Troubleshoot Guide */}
      {firebaseError === "permission_denied" && (
        <div className="bg-amber-50/90 border border-amber-200 rounded-3xl p-5 shadow-sm space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-amber-600 h-6 w-6 shrink-0 mt-0.5 animate-pulse" />
            <div>
              <h3 className="text-sm font-bold text-amber-900">
                Akses Firebase Ditolak (permission_denied)
              </h3>
              <p className="text-xs text-amber-700 mt-1 leading-relaxed font-medium">
                Aplikasi gagal menyinkronkan data sensor karena aturan keamanan (Rules) di Firebase Console Anda melarang pembacaan/penulisan tanpa login yang sesuai.
              </p>
              <p className="text-[11px] text-amber-600 mt-2 font-bold">
                💡 Mode Simulasi Aktif: Dashboard beralih ke Mode Simulasi Mandiri (Local telemetry) agar seluruh fitur & kontrol IoT tetap dapat diuji dengan lancar!
              </p>
            </div>
          </div>
          
          <div className="bg-slate-900 p-4 rounded-2xl font-mono text-xs text-emerald-400 overflow-x-auto space-y-1.5 border border-slate-800">
            <p className="font-bold border-b border-slate-800 pb-1 text-[10px] uppercase tracking-wider text-slate-300">
              Aturan Keamanan (Paste ke Firebase - Realtime Database Rules):
            </p>
            <pre className="text-[11px] text-slate-200 leading-normal">
{`{
  "rules": {
    "machines": {
      "$machineCode": {
        ".read": "true",
        ".write": "true"
      }
    }
  }
}`}
            </pre>
          </div>
          
          <div className="text-[10px] md:text-xs text-amber-800 bg-amber-100/50 px-3 py-2 rounded-xl leading-normal">
            <strong>Cara Memperbaiki:</strong> Buka tab <strong>Rules</strong> di panel Realtime Database di Firebase Console Anda, ganti isinya dengan kode JSON di atas, lalu tekan tombol <strong>Publish</strong>.
          </div>
        </div>
      )}

      {/* Overview stats alert */}
      {warningCount > 0 ? (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
          <AlertCircle className="text-amber-600 h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-amber-900">Perhatian Beranda</h3>
            <p className="text-xs text-amber-700 mt-0.5">
              Terdapat **{warningCount} peringatan** yang belum dibaca mengenai kondisi sistem. Cek tab Notifikasi atau tanyakan solusi langsung pada AI.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-start gap-3">
          <CheckCircle className="text-emerald-600 h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-emerald-900">Semua Indikator Stabil</h3>
            <p className="text-xs text-emerald-700 mt-0.5">
              Sistem sensor kami menunjukkan korelasi sempurna antara suhu, keasaman, dan ketinggian kolam. Nutrisi mengalir secara efisien.
            </p>
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      <div>
        <h2 className="text-base font-bold text-emerald-950 mb-4 px-1 flex items-center justify-between">
          <span>Metrik Real-time IoT</span>
          <span className="text-xs text-emerald-500 font-medium flex items-center gap-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Sensor Live Updated
          </span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card: Water Temp */}
          <div className="bg-white p-5 rounded-2xl border border-emerald-100/70 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-orange-50 text-orange-600">
                <Thermometer className="h-5 w-5" />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                isTempSafe ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
              }`}>
                {isTempSafe ? 'Ideal' : 'Kurang Baik'}
              </span>
            </div>
            
            <div className="mt-4">
              <span className="text-sm text-emerald-800 font-medium block">Suhu Air</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-3xl font-black text-emerald-950">{metrics.waterTemp}</span>
                <span className="text-emerald-500 font-medium text-lg">°C</span>
              </div>
            </div>

            {/* Custom mini bar graph indicator */}
            <div className="mt-4 space-y-1">
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    isTempSafe ? 'bg-orange-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(10, (metrics.waterTemp / 40) * 100))}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[9px] text-emerald-600 font-medium">
                <span>Min: 20°C</span>
                <span>Ideal: 24-30°C</span>
                <span>Max: 40°C</span>
              </div>
            </div>
          </div>

          {/* Card: pH level */}
          <div className="bg-white p-5 rounded-2xl border border-emerald-100/70 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
                <Filter className="h-5 w-5" />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                isPhSafe ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
              }`}>
                {isPhSafe ? 'Ideal' : 'Kurang Baik'}
              </span>
            </div>
            
            <div className="mt-4">
              <span className="text-sm text-emerald-800 font-medium block">Kadar pH Air</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-3xl font-black text-emerald-950">{metrics.phLevel}</span>
                <span className="text-emerald-500 font-medium text-lg">pH</span>
              </div>
            </div>

            {/* Custom pH meter */}
            <div className="mt-4 space-y-1">
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden relative">
                {/* Highlight ideal area of pH */}
                <div className="absolute left-[45%] right-[25%] top-0 bottom-0 bg-emerald-200/50"></div>
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    isPhSafe ? 'bg-purple-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${(metrics.phLevel / 14) * 100}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[9px] text-emerald-600 font-medium">
                <span>Asam (0)</span>
                <span>Netral (7.0)</span>
                <span>Basa (14)</span>
              </div>
            </div>
          </div>

          {/* Card: Water Level */}
          <div className="bg-white p-5 rounded-2xl border border-emerald-100/70 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                <Waves className="h-5 w-5" />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                isLevelSafe ? 'bg-emerald-50 text-emerald-700' : 'bg-yellow-50 text-yellow-700'
              }`}>
                {isLevelSafe ? 'Cukup' : 'Rendah!'}
              </span>
            </div>
            
            <div className="mt-4">
              <span className="text-sm text-emerald-800 font-medium block">Ketinggian Air</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-3xl font-black text-emerald-950">{metrics.waterLevel}</span>
                <span className="text-emerald-500 font-medium text-lg">%</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4 space-y-1">
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    isLevelSafe ? 'bg-blue-500' : 'bg-yellow-500 animate-pulse'
                  }`}
                  style={{ width: `${metrics.waterLevel}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[9px] text-emerald-600 font-medium">
                <span>Kritis (&lt;50%)</span>
                <span>Target: &gt;70%</span>
                <span>Penuh (100%)</span>
              </div>
            </div>
          </div>

          {/* Card: Humidity */}
          <div className="bg-white p-5 rounded-2xl border border-emerald-100/70 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                <Droplet className="h-5 w-5" />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                isHumiditySafe ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
              }`}>
                {isHumiditySafe ? 'Ideal' : 'Kering'}
              </span>
            </div>
            
            <div className="mt-4">
              <span className="text-sm text-emerald-800 font-medium block">Kelembaban Udara</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-3xl font-black text-emerald-950">{metrics.humidity}</span>
                <span className="text-emerald-500 font-medium text-lg">%</span>
              </div>
            </div>

            {/* Custom bar */}
            <div className="mt-4 space-y-1">
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                  style={{ width: `${metrics.humidity}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[9px] text-emerald-600 font-medium">
                <span>Rendah</span>
                <span>Ideal: 50-85%</span>
                <span>Tinggi</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Aquaponics Eco Balance Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left: Fish and Plant status */}
        <div className="bg-white p-6 rounded-3xl border border-emerald-100/70 shadow-sm space-y-5">
          <h2 className="text-sm font-bold text-emerald-950 uppercase tracking-widest flex items-center gap-2">
            <Activity className="text-emerald-600 h-4 w-4" /> Keseimbangan Ekosistem
          </h2>

          <div className="grid grid-cols-2 gap-4">
            {/* Plant Health Card */}
            <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block">Status Tanaman</span>
                <span className="text-sm font-black text-emerald-900">{metrics.plantHealth}</span>
              </div>
            </div>

            {/* Fish status */}
            <div className="bg-blue-50/30 p-4 rounded-2xl border border-blue-50 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-100 text-blue-700">
                <Fish className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 block">Estimasi Ikan</span>
                <span className="text-sm font-black text-blue-900">{metrics.fishCount} Ekor Aktif</span>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100/60">
            🐟 Ikan nila memproduksi sisa organik (amonia). Bakteri bio-filter mengubahnya menjadi nitrat untuk diserap akar selada/kangkung Anda sebagai pupuk gratis. Keduanya saling mendukung kelangsungan hidup!
          </div>

          <div className="flex gap-2 text-[11px] font-bold">
            <div className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-full flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5" /> Pertumbuhan: +12% / minggu
            </div>
            <div className="bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full flex items-center gap-1">
              <Award className="h-3.5 w-3.5" /> Grade Panen: A
            </div>
          </div>
        </div>

        {/* Right: Active IoT Devices Summary */}
        <div className="bg-white p-6 rounded-3xl border border-emerald-100/70 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-emerald-950 uppercase tracking-widest flex items-center justify-between">
            <span>Status Perangkat IoT</span>
            <span className="text-xs text-emerald-700 font-semibold px-2 py-0.5 rounded-full bg-emerald-50">3 Terhubung</span>
          </h2>

          <div className="space-y-3">
            {/* Water Pump */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${controls.waterPump ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  <Waves className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Sirkulasi Pompa Air</span>
                  <span className="text-[10px] text-slate-500 block">Bekerja menyaring amonia ikan</span>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                controls.waterPump ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
              }`}>
                {controls.waterPump ? `${controls.waterPumpSpeed}% Aktif` : 'Mati'}
              </span>
            </div>

            {/* Lampu UV */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${controls.uvLight ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  <Thermometer className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Lampu UV LED Grow</span>
                  <span className="text-[10px] text-slate-500 block">Membantu fotosintesis malam hari</span>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                controls.uvLight ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
              }`}>
                {controls.uvLight ? `${controls.uvLightBrightness}% Aktif` : 'Mati'}
              </span>
            </div>

            {/* Pakan Otomatis */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${controls.autoFeeder ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  <Activity className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Pemberi Pakan (Feeder)</span>
                  <span className="text-[10px] text-slate-500 block">Rutin memberi pelet ke kolam</span>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                controls.autoFeeder ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
              }`}>
                {controls.autoFeeder ? `Tiap ${controls.feederFrequency} jam` : 'Mati'}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
