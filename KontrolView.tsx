import React from 'react';
import { ControlsState } from '../types';
import { 
  Tv, 
  Waves, 
  Lightbulb, 
  Clock, 
  TrendingUp, 
  Settings, 
  Coffee,
  Check,
  Zap,
  Info
} from 'lucide-react';

interface KontrolViewProps {
  controls: ControlsState;
  onChange: (newControls: Partial<ControlsState>) => void;
  onSave?: () => void;
}

export default function KontrolView({ controls, onChange, onSave }: KontrolViewProps) {
  const toggleWaterPump = () => {
    onChange({ waterPump: !controls.waterPump });
  };

  const toggleUvLight = () => {
    onChange({ uvLight: !controls.uvLight });
  };

  const toggleAutoFeeder = () => {
    onChange({ autoFeeder: !controls.autoFeeder });
  };

  return (
    <div className="space-y-6">
      {/* View Header */}
      <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm">
        <h1 className="text-xl font-black text-emerald-950 flex items-center gap-2">
          <Settings className="text-emerald-600 h-5 w-5" /> Panel Kontrol IoT
        </h1>
        <p className="text-xs text-emerald-700/80 mt-1">
          Kendalikan seluruh aktuator mekanik dan listrik pada mesin LihatKebunku secara real-time. Status perubahan langsung dikirimkan ke mikrokontroler mesin.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Device 1: Pompa Air */}
        <div className={`bg-white p-6 rounded-3xl border transition-all duration-300 shadow-sm flex flex-col justify-between ${
          controls.waterPump ? 'border-emerald-500/30 shadow-md ring-1 ring-emerald-500/10' : 'border-emerald-100/70'
        }`}>
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`p-3 rounded-2xl transition-all duration-300 ${
                  controls.waterPump ? 'bg-emerald-600 text-white animate-bounce' : 'bg-slate-100 text-slate-400'
                }`}>
                  <Waves className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-emerald-950">Pompa Air Kolam</h3>
                  <p className="text-[10px] text-slate-500">Sirkulasi & Aerasi Oksigen</p>
                </div>
              </div>

              {/* IOS Styled Switch */}
              <button
                onClick={toggleWaterPump}
                type="button"
                className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                  controls.waterPump ? 'bg-emerald-600' : 'bg-slate-200'
                }`}
              >
                <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform transition-transform duration-300 ${
                  controls.waterPump ? 'translate-x-6' : 'translate-x-0'
                }`}></div>
              </button>
            </div>

            {/* Animation effect */}
            {controls.waterPump ? (
              <div className="mt-4 bg-emerald-50 p-2.5 rounded-xl border border-emerald-100/60 text-[10px] text-emerald-800 flex items-center gap-2">
                <Zap className="h-3 w-3 text-emerald-600 animate-pulse" />
                <span>Tekanan sirkulasi berjalan lancar. Mengisap amonia kolam ke media filter tanaman.</span>
              </div>
            ) : (
              <div className="mt-4 bg-red-50 p-2.5 rounded-xl border border-red-100/60 text-[10px] text-red-800 flex items-center gap-2">
                <Info className="h-3 w-3 text-red-600" />
                <span>Aliran air mati! Tanaman kangkung tidak menerima gizi dan ikan kekurangan oksigen.</span>
              </div>
            )}


          </div>

          <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center text-[11px] text-slate-500">
            <span>Daya Listrik Terpakai:</span>
            <span className="font-mono font-bold text-emerald-800">{controls.waterPump ? '12.4 Watt' : '0.0 Watt'}</span>
          </div>
        </div>

        {/* Device 2: Lampu UV Growlight */}
        <div className={`bg-white p-6 rounded-3xl border transition-all duration-300 shadow-sm flex flex-col justify-between ${
          controls.uvLight ? 'border-emerald-500/30 shadow-md ring-1 ring-emerald-500/10' : 'border-emerald-100/70'
        }`}>
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`p-3 rounded-2xl transition-all duration-300 ${
                  controls.uvLight ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' : 'bg-slate-100 text-slate-400'
                }`}>
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-emerald-950">Lampu UV LED</h3>
                  <p className="text-[10px] text-slate-500">Fotosintesis & Filter Alga</p>
                </div>
              </div>

              {/* IOS Styled Switch */}
              <button
                onClick={toggleUvLight}
                type="button"
                className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                  controls.uvLight ? 'bg-emerald-600' : 'bg-slate-200'
                }`}
              >
                <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform transition-transform duration-300 ${
                  controls.uvLight ? 'translate-x-6' : 'translate-x-0'
                }`}></div>
              </button>
            </div>

            {/* Animation effect */}
            {controls.uvLight ? (
              <div className="mt-4 bg-amber-50 p-2.5 rounded-xl border border-amber-100/60 text-[10px] text-amber-800 flex items-center gap-2">
                <Zap className="h-3 w-3 text-amber-600 animate-pulse" />
                <span>Spektrum fotosintesis murni aktif. Meniru spektrum sinar matahari agar daun tanaman tegak segar.</span>
              </div>
            ) : (
              <div className="mt-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100/60 text-[10px] text-slate-500 flex items-center gap-2">
                <Info className="h-3 w-3 text-slate-500" />
                <span>Lampu padam. Tanaman mengandalkan cahaya ambien ruangan saja saat ini.</span>
              </div>
            )}


          </div>

          <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center text-[11px] text-slate-500">
            <span>Daya Listrik Terpakai:</span>
            <span className="font-mono font-bold text-emerald-800">{controls.uvLight ? '8.5 Watt' : '0.0 Watt'}</span>
          </div>
        </div>

        {/* Device 3: Auto Feeder */}
        <div className={`bg-white p-6 rounded-3xl border transition-all duration-300 shadow-sm flex flex-col justify-between lg:col-span-1 ${
          controls.autoFeeder ? 'border-emerald-500/30 shadow-md ring-1 ring-emerald-500/10' : 'border-emerald-100/70'
        }`}>
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`p-3 rounded-2xl transition-all duration-300 ${
                  controls.autoFeeder ? 'bg-orange-600 text-white animate-pulse' : 'bg-slate-100 text-slate-400'
                }`}>
                  <Coffee className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-emerald-950">Auto Fish Feeder</h3>
                  <p className="text-[10px] text-slate-500">Pemberi Pakan Ikan Otomatis</p>
                </div>
              </div>

              {/* IOS Styled Switch */}
              <button
                onClick={toggleAutoFeeder}
                type="button"
                className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                  controls.autoFeeder ? 'bg-emerald-600' : 'bg-slate-200'
                }`}
              >
                <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform transition-transform duration-300 ${
                  controls.autoFeeder ? 'translate-x-6' : 'translate-x-0'
                }`}></div>
              </button>
            </div>

            {/* Animation effect */}
            {controls.autoFeeder ? (
              <div className="mt-4 bg-orange-50 p-2.5 rounded-xl border border-orange-100/60 text-[10px] text-orange-800 flex items-center gap-2">
                <Check className="h-3 w-3 text-orange-600 shrink-0" />
                <span>Pakan otomatis menyala secara terjadwal. Ikan nila mendapat asupan gizi konsisten.</span>
              </div>
            ) : (
              <div className="mt-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100/60 text-[10px] text-slate-500 flex items-center gap-2">
                <Info className="h-3 w-3 text-slate-500 shrink-0" />
                <span>Pakan otomatis mati. Anda perlu memberi pakan ikan secara manual.</span>
              </div>
            )}

            <div className="mt-6 space-y-4">
              {/* Frequency slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-emerald-900">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Frekuensi Jadwal</span>
                  <span className="font-mono">Tiap {controls.feederFrequency} Jam</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="24"
                  step="4"
                  disabled={!controls.autoFeeder}
                  value={controls.feederFrequency}
                  onChange={(e) => onChange({ feederFrequency: parseInt(e.target.value) })}
                  className="w-full h-1.5 bg-slate-100 border-none rounded-lg appearance-none cursor-pointer accent-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <div className="flex justify-between text-[9px] text-slate-400 font-medium">
                  <span>Sering (4 jam)</span>
                  <span>Sedang (12 jam)</span>
                  <span>Jarang (24 jam)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center text-[11px] text-slate-500">
            <span>Daya Listrik Terpakai:</span>
            <span className="font-mono font-bold text-emerald-800">{controls.autoFeeder ? '1.5 Watt' : '0.0 Watt'}</span>
          </div>
        </div>

      </div>

      {/* Manual Action Buttons (Save/Sync configurations) */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          onClick={() => onChange({ waterPump: true, waterPumpSpeed: 70, uvLight: true, uvLightBrightness: 60, autoFeeder: true, feederFrequency: 8, feederAmount: 15 })}
          className="border border-emerald-200 text-emerald-700 hover:bg-emerald-50 active:scale-95 text-xs font-bold px-5 py-3 rounded-2xl transition-all cursor-pointer"
        >
          Reset ke Setelan Ideal standard
        </button>
        {onSave && (
          <button
            onClick={onSave}
            className="bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95 text-xs font-bold px-6 py-3 rounded-2xl transition-all shadow-md shadow-emerald-600/10 flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="h-4 w-4" /> Simpan Perubahan Utama
          </button>
        )}
      </div>
    </div>
  );
}
