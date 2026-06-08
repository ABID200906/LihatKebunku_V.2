import React, { useState } from 'react';
import Logo from './Logo';
import { MachineInfo } from '../types';

interface LoginScreenProps {
  onConnect: (info: MachineInfo) => void;
}

export default function LoginScreen({ onConnect }: LoginScreenProps) {
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!code.trim()) {
      setError('Kode Mesin tidak boleh kosong.');
      return;
    }
    if (!password.trim()) {
      setError('Sandi Mesin tidak boleh kosong.');
      return;
    }

    setLoading(true);

    // Simulate connection delay
    setTimeout(() => {
      const demoInfo: MachineInfo = {
        machineCode: code.toUpperCase(),
        machinePassword: password,
        isConnected: true,
      };
      
      // Save to localStorage
      localStorage.setItem('lkb_connected_machine', JSON.stringify(demoInfo));
      onConnect(demoInfo);
      setLoading(false);
    }, 1200);
  };

  const useDemoMachine = () => {
    setCode('LKB-779-AQUAPONIC');
    setPassword('admin123');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-emerald-50/50 p-4 font-sans selection:bg-emerald-200">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-emerald-100/80 shadow-xl shadow-emerald-900/5 hover:shadow-2xl hover:shadow-emerald-900/10 transition-all duration-300">
        <div className="flex flex-col items-center justify-center text-center pb-6">
          <Logo size="xl" showText={true} />
          <p className="mt-4 text-sm text-emerald-700/80 max-w-[280px]">
            Masuk dan hubungkan sistem IoT kebun & kolam aquaponics Anda
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-50 text-red-600 text-xs p-3 rounded-2xl border border-red-100">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2" htmlFor="machine-code">
              Kode Mesin (IoT ID)
            </label>
            <input
              id="machine-code"
              type="text"
              placeholder="Contoh: LKB-779-AQUAPONIC"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-emerald-950 font-medium placeholder:text-emerald-300 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2" htmlFor="machine-password">
              Sandi Mesin
            </label>
            <input
              id="machine-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-emerald-950 font-medium placeholder:text-emerald-300 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm py-3 px-4 rounded-2xl flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md shadow-emerald-600/15 disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Menghubungkan...
              </span>
            ) : (
              'Hubungkan Mesin'
            )}
          </button>
        </form>

        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-emerald-100"></div>
          <span className="flex-shrink mx-4 text-xs text-emerald-400 font-semibold uppercase tracking-wider">Atau</span>
          <div className="flex-grow border-t border-emerald-100"></div>
        </div>

        <button
          onClick={useDemoMachine}
          type="button"
          className="w-full bg-white hover:bg-emerald-50 text-emerald-700 font-bold text-xs py-3 rounded-2xl border-2 border-dashed border-emerald-200 hover:border-emerald-300 flex items-center justify-center transition-all duration-150 cursor-pointer"
        >
          Gunakan Kode Demo & Hubungkan
        </button>

        <div className="mt-8 text-center">
          <p className="text-[11px] text-emerald-500 font-medium">
            Belum memiliki mesin? Silakan periksa kemasan produk atau hubungi admin support LihatKebunku untuk lisensi.
          </p>
        </div>
      </div>
    </div>
  );
}
