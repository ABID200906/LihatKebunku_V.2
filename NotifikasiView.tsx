import React from 'react';
import { NotificationItem } from '../types';
import { 
  Bell, 
  Trash2, 
  CheckCheck, 
  AlertCircle, 
  Info, 
  CheckCircle2,
  Cpu,
  PlusCircle
} from 'lucide-react';

interface NotifikasiViewProps {
  notifications: NotificationItem[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onClearAll: () => void;
  onSimulateError: (type: 'warning' | 'info' | 'success') => void;
  pushPermission: string;
  onRequestPermission: () => void;
}

export default function NotifikasiView({ 
  notifications, 
  onMarkRead, 
  onMarkAllRead, 
  onClearAll,
  onSimulateError,
  pushPermission,
  onRequestPermission
}: NotifikasiViewProps) {
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />;
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />;
      default:
        return <Info className="h-5 w-5 text-blue-600 shrink-0" />;
    }
  };

  const getBgColor = (type: string, read: boolean) => {
    if (read) return 'bg-white opacity-70 border-slate-100';
    switch (type) {
      case 'warning':
        return 'bg-red-50/80 border-red-100 ring-1 ring-red-500/5';
      case 'success':
        return 'bg-emerald-50/60 border-emerald-100 ring-1 ring-emerald-500/5';
      default:
        return 'bg-blue-50/60 border-blue-100 ring-1 ring-blue-500/5';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header controls */}
      <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-emerald-950 flex items-center gap-2">
            <Bell className="text-emerald-600 h-5 w-5" /> Notifikasi Sistem IoT
          </h1>
          <p className="text-xs text-emerald-700/80 mt-1">
            Log peringatan bahaya, status harian kolam, dan laporan pakan terjadwal. Anda memiliki **{unreadCount} pesan baru**.
          </p>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={onMarkAllRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-1.5 border border-emerald-200 text-emerald-800 disabled:opacity-50 text-xs font-bold px-4 py-2.5 rounded-full hover:bg-emerald-50 active:scale-95 transition-all cursor-pointer"
          >
            <CheckCheck className="h-4 w-4" /> Baca Semua
          </button>
          <button
            onClick={onClearAll}
            disabled={notifications.length === 0}
            className="flex items-center gap-1.5 border border-red-100 text-red-700 disabled:opacity-50 text-xs font-bold px-4 py-2.5 rounded-full hover:bg-red-50 active:scale-95 transition-all cursor-pointer"
          >
            <Trash2 className="h-4 w-4" /> Hapus Histori
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Column: Notification Control Panel & Simulation Board */}
        <div className="lg:col-span-1 space-y-4">
          
          {/* Native OS Push Notification Status Card */}
          <div className="bg-white p-5 rounded-3xl border border-emerald-200 shadow-sm space-y-4 overflow-hidden relative">
            <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 w-16 h-16 rounded-full bg-emerald-500/5"></div>
            
            <h2 className="text-xs font-black text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
              <Bell className="text-emerald-600 h-4 w-4 animate-bounce" /> Push Notifikasi HP
            </h2>

            {pushPermission === 'granted' ? (
              <div className="space-y-3">
                <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-2xl">
                  <span className="text-emerald-700 font-extrabold text-[11px] block flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Notifikasi Aktif ✅
                  </span>
                  <p className="text-[10px] text-emerald-600/90 mt-1 font-medium leading-relaxed">
                    Aplikasi terpasang Anda sekarang dapat mengirim alarm popup langsung ke HP/Desktop seperti aplikasi Play Store!
                  </p>
                </div>
                <div className="text-[9px] text-slate-400 leading-normal">
                  Sistem otomatis membunyikan getar, mengeluarkan suara, dan melayangkan pemberitahuan di lockscreen bila sensor kritis terjadi.
                </div>
              </div>
            ) : pushPermission === 'denied' ? (
              <div className="space-y-3">
                <div className="bg-red-50 border border-red-100 p-3 rounded-2xl">
                  <span className="text-red-700 font-extrabold text-[11px] block">
                    Izin Diblokir ❌
                  </span>
                  <p className="text-[10px] text-red-600/90 mt-1 font-medium leading-relaxed">
                    Akses dibatalkan oleh browser. Anda harus membuka pengaturan browser di ujung atas layar Anda untuk memberikan izin.
                  </p>
                </div>
                <div className="text-[9px] text-slate-400 leading-normal">
                  Tips: Tekan tombol ikon gembok / setelan di bilah alamat browser, lalu ubah opsi Notifikasi menjadi "Izinkan".
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Dapatkan kenyamanan notifikasi lockscreen HP secara real-time kapan pun ada krisis sirkulasi atau jadwal pakan dilakukan.
                </p>
                <button
                  onClick={onRequestPermission}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold py-2.5 px-3 rounded-2xl text-xs transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm shadow-emerald-600/10 hover:shadow-emerald-600/25"
                >
                  <Bell className="h-4 w-4 shrink-0" /> Aktifkan Notifikasi HP
                </button>
                <div className="text-[9px] text-slate-400 text-center leading-normal">
                  Tekan "Izinkan" pada dialog popup browser yang muncul.
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-5 rounded-3xl border border-emerald-200/80 shadow-sm space-y-4">
            <h2 className="text-xs font-black text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="text-emerald-600 h-4 w-4" /> Lab IoT Simulator
            </h2>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Ingin menguji responsivitas AI atau sistem notifikasi? Klik tombol pemicu simulasi eror sensor di bawah ini:
            </p>

            <div className="space-y-2">
              <button
                onClick={() => onSimulateError('warning')}
                className="w-full bg-red-50 hover:bg-red-100 text-red-800 border border-red-100 text-xs font-bold py-2.5 px-3 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="h-4 w-4" /> Simulasikan Air Keruh / Bahaya
              </button>
              
              <button
                onClick={() => onSimulateError('info')}
                className="w-full bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100 text-xs font-bold py-2.5 px-3 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="h-4 w-4" /> Simulasikan Pakan Habis
              </button>

              <button
                onClick={() => onSimulateError('success')}
                className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-100 text-xs font-bold py-2.5 px-3 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="h-4 w-4" /> Simulasikan pH Stabil Kembali
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Alerts List */}
        <div className="lg:col-span-3 space-y-3">
          {notifications.length === 0 ? (
            <div className="bg-white rounded-3xl border border-emerald-100 p-12 flex flex-col items-center text-center justify-center">
              <div className="p-4 rounded-full bg-slate-50 text-slate-400 mb-4 border border-dashed border-slate-200">
                <Bell className="h-8 w-8" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Tidak ada tanggapan atau peringatan</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                Kotak masuk Anda kosong. Gunakan panel IoT Simulator di kiri untuk menambahkan notifikasi baru ke sistem.
              </p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => onMarkRead(notif.id)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex gap-4 items-start ${getBgColor(notif.type, notif.read)}`}
              >
                <div className="mt-0.5 shrink-0">
                  {getIcon(notif.type)}
                </div>

                <div className="flex-grow space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={`text-xs font-bold ${notif.read ? 'text-slate-500' : 'text-slate-800'}`}>
                      {notif.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium font-mono shrink-0">
                      {notif.time}
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed ${notif.read ? 'text-slate-400 line-through' : 'text-slate-600'}`}>
                    {notif.message}
                  </p>
                </div>

                {!notif.read && (
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
