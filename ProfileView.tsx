import React, { useState } from 'react';
import { MachineInfo, SystemMetrics } from '../types';
import { 
  User, 
  Settings, 
  LogOut, 
  Sliders, 
  ShieldAlert, 
  CheckCircle2, 
  Cpu, 
  Mail,
  UserCheck
} from 'lucide-react';

interface ProfileViewProps {
  machineInfo: MachineInfo | null;
  metrics: SystemMetrics;
  onDisconnect: () => void;
  userEmail: string;
}

export default function ProfileView({ machineInfo, metrics, onDisconnect, userEmail }: ProfileViewProps) {
  const [userName, setUserName] = useState('Pekebun LihatKebunku');
  const [alertThresholds, setAlertThresholds] = useState({
    minTemp: 24,
    maxTemp: 30,
    minPh: 6.5,
    maxPh: 7.5
  });
  const [savedStatus, setSavedStatus] = useState(false);

  const handleSaveThresholds = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedStatus(true);
    setTimeout(() => {
      setSavedStatus(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* View Header */}
      <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm">
        <h1 className="text-xl font-black text-emerald-950 flex items-center gap-2">
          <User className="text-emerald-600 h-5 w-5" /> Pengaturan & Profil Pengguna
        </h1>
        <p className="text-xs text-emerald-700/80 mt-1">
          Atur informasi profil, ambang batas alarm (threshold) sensor, dan sinkronisasi mesin IoT LihatKebunku Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Column 1: User Profile & Connection info */}
        <div className="space-y-6 lg:col-span-1">
          {/* User profile card */}
          <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col items-center text-center">
            <div className="relative">
              <div className="w-20 h-20 bg-emerald-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-emerald-600/10 border-4 border-white">
                {userName.charAt(0)}
              </div>
              <div className="absolute bottom-0 right-0 p-1.5 rounded-full bg-emerald-500 text-white border-2 border-white shadow-md">
                <UserCheck className="h-3.5 w-3.5" />
              </div>
            </div>

            <h3 className="text-sm font-bold text-emerald-950 mt-4">{userName}</h3>
            <span className="text-[10px] text-emerald-600 font-semibold uppercase tracking-wider">Level: Urban Agromaster</span>

            <div className="w-full border-t border-slate-100 my-4"></div>

            <div className="w-full space-y-3.5 text-left">
              <div className="flex items-center gap-2.5 text-xs text-slate-600">
                <Mail className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{userEmail || 'alaikaabid@gmail.com'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-600">
                <Cpu className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="font-mono">IP Mesin: 192.168.1.144</span>
              </div>
            </div>

            <div className="w-full mt-6">
              <button
                onClick={onDisconnect}
                className="w-full bg-red-50 hover:bg-red-100 hover:text-red-700 active:scale-95 text-red-600 text-xs font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer border border-red-100 transition-all"
              >
                <LogOut className="h-4 w-4" /> Putuskan Hubungan Mesin
              </button>
            </div>
          </div>

          {/* Connected Machine Metadata info */}
          {machineInfo && (
            <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Spesifikasi Lisensi</span>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-dashed border-slate-100">
                  <span className="text-slate-500">Kode Serial Mesin:</span>
                  <span className="font-black text-emerald-990 font-mono text-[11px]">{machineInfo.machineCode}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-dashed border-slate-100">
                  <span className="text-slate-500">Tipe Hardware:</span>
                  <span className="font-bold text-slate-700 font-mono">LihatKebunku IoT v4.0</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Garansi Layanan:</span>
                  <span className="text-emerald-600 font-bold">Aktif s/d Juni 2027</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Column 2: Sensor Threshold Settings (Editable form) */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSaveThresholds} className="bg-white p-6 rounded-3xl border border-emerald-100/80 shadow-sm space-y-6">
            <h2 className="text-sm font-bold text-emerald-950 uppercase tracking-widest flex items-center gap-2">
              <ShieldAlert className="text-emerald-600 h-4 w-4" /> Batas Alarm Aman (Alert Threshold)
            </h2>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Tentukan rentang nilai ideal sensor di bawah ini. Notifikasi bahaya dan peringatan otomatis akan dipicu jika nilai sensor melompat keluar dari rentang batas aman ini.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Temperature threshold */}
              <div className="space-y-4 p-4 rounded-2xl bg-orange-50/10 border border-orange-100/50">
                <h4 className="text-xs font-bold text-orange-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span> Sensor Suhu Kolam (°C)
                </h4>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Suhu Minimal Ideal
                    </label>
                    <input
                      type="number"
                      min="15"
                      max="25"
                      value={alertThresholds.minTemp}
                      onChange={(e) => setAlertThresholds({ ...alertThresholds, minTemp: parseFloat(e.target.value) })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Suhu Maksimal Ideal
                    </label>
                    <input
                      type="number"
                      min="28"
                      max="38"
                      value={alertThresholds.maxTemp}
                      onChange={(e) => setAlertThresholds({ ...alertThresholds, maxTemp: parseFloat(e.target.value) })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* pH Threshold */}
              <div className="space-y-4 p-4 rounded-2xl bg-purple-50/10 border border-purple-100/50">
                <h4 className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span> Sensor Keasaman pH
                </h4>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      pH Minimal Ideal
                    </label>
                    <input
                      type="number"
                      min="5.0"
                      max="7.0"
                      step="0.1"
                      value={alertThresholds.minPh}
                      onChange={(e) => setAlertThresholds({ ...alertThresholds, minPh: parseFloat(e.target.value) })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      pH Maksimal Ideal
                    </label>
                    <input
                      type="number"
                      min="7.2"
                      max="9.0"
                      step="0.1"
                      value={alertThresholds.maxPh}
                      onChange={(e) => setAlertThresholds({ ...alertThresholds, maxPh: parseFloat(e.target.value) })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-4">
              <span className={`text-xs font-semibold flex items-center gap-1.5 transition-opacity duration-300 ${
                savedStatus ? 'text-emerald-600 opacity-100' : 'opacity-0'
              }`}>
                <CheckCircle2 className="h-4 w-4" /> Batas ambing berhasil diperbarui!
              </span>
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold px-6 py-3 rounded-2xl transition-all shadow-md shadow-emerald-600/10 cursor-pointer"
              >
                Simpan Setelan Ambang Batas
              </button>
            </div>
          </form>

          {/* Quick instructions manual */}
          <div className="bg-slate-50 border border-slate-100/80 p-5 rounded-3xl space-y-2.5">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <Sliders className="h-4 w-4 text-emerald-600" /> Tips Perawatan Berkala dari LihatKebunku
            </h4>
            <div className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
              <p>• **Pengurasan Filter:** Bersihkan busa filter minimal 2 minggu sekali agar aliran sirkulasi bakteri nitrosomonas tidak buntu.</p>
              <p>• **Pembersihan Kolam:** Buang residu sisa feces ikan di dasar tangki kolam jika tinggi endapan di atas 2 cm untuk menghindari amonia naik.</p>
              <p>• **Cek Daun Sayur:** Amati daun kangkung/selada. Jika berwarna pucat kekuningan, berarti sistem kekurangan zat besi (Fe) atau filter terlalu dingin.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
