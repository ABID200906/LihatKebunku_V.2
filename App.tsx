import React, { useState, useEffect } from 'react';
import { 
  MachineInfo, 
  SystemMetrics, 
  ControlsState, 
  NotificationItem, 
  ChatMessage 
} from './types';
import LoginScreen from './components/LoginScreen';
import BerandaView from './components/BerandaView';
import KontrolView from './components/KontrolView';
import AIView from './components/AIView';
import NotifikasiView from './components/NotifikasiView';
import ProfileView from './components/ProfileView';
import Logo from './components/Logo';

// Firebase Imports
import { rtdb, auth } from './lib/firebase';
import { ref, onValue, set, update } from 'firebase/database';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';

import { 
  Home, 
  Sliders, 
  Sparkles, 
  Bell, 
  User, 
  Cpu, 
  LogOut,
  Waves,
  Zap,
  Activity
} from 'lucide-react';

export default function App() {
  // Machine Auth State
  const [machineInfo, setMachineInfo] = useState<MachineInfo | null>(() => {
    const stored = localStorage.getItem('lkb_connected_machine');
    return stored ? JSON.parse(stored) : null;
  });

  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState<'beranda' | 'kontrol' | 'ai' | 'notifikasi' | 'profile'>('beranda');

  // Real-time IoT Metrics State
  const [metrics, setMetrics] = useState<SystemMetrics>({
    waterTemp: 27.4,
    phLevel: 7.1,
    waterLevel: 84,
    humidity: 62,
    fishCount: 28,
    plantHealth: 'Sehat & Prima'
  });

  // IoT Controls State
  const [controls, setControls] = useState<ControlsState>({
    waterPump: true,
    waterPumpSpeed: 75,
    uvLight: false,
    uvLightBrightness: 50,
    autoFeeder: true,
    feederFrequency: 8,
    feederAmount: 15
  });

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "notif-1",
      title: "Sirkulasi Aliran Air Lancar",
      message: "Daya pompa kolam stabil pada 75%. Sirkulasi filter biologis kangkung terdeteksi optimal.",
      type: "success",
      time: "09:02",
      read: false
    },
    {
      id: "notif-2",
      title: "Jadwal Pakan Berhasil",
      message: "Mesin Auto Fish Feeder berhasil melepas 15g pelet pakan nila ke permukaan air kolam.",
      type: "info",
      time: "08:00",
      read: true
    },
    {
      id: "notif-3",
      title: "Suhu Air Mendekati Batas Atas",
      message: "Suhu air kolam sempat menyentuh angka 30.5°C pada tengah hari kemarin. Aerasi ditingkatkan otomatis.",
      type: "warning",
      time: "Kemarin",
      read: true
    }
  ]);

  // AI Chat Room state
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Halo! Selamat bertemu di **LihatKebunku AI Smart Companion**! 🌿🐟\n\nSaya telah memuat seluruh data sensor IoT terkini dari kolam aquaponics Anda. Silakan klik salah satu rekomendasi pertanyaan di bawah atau tanyakan permasalahan daun menguning, pH air, kebersihan filter, serta nutrisi pakan ikan Anda!',
      timestamp: new Date()
    }
  ]);

  // Connected user email
  const [userEmail, setUserEmail] = useState('alaikaabid@gmail.com');

  // Push notifications permission state
  const [pushPermission, setPushPermission] = useState<string>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });

  // Track session mount time to only alert for newly received alarms
  const sessionStartTimeRef = React.useRef<number>(Date.now());

  const handleRequestPushPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      alert("Browser atau perangkat Anda tidak mendukung Notifikasi Sistem.");
      return;
    }
    const result = await Notification.requestPermission();
    setPushPermission(result);
    if (result === 'granted') {
      try {
        new Notification("Notifikasi LihatKebunku Aktif! 🌿", {
          body: "Anda akan mendapatkan pesan pop-up real-time di HP / Desktop layaknya aplikasi Play Store!",
        });
      } catch (err) {
        console.warn("Direct Notification constructor unsupported on current device layout, using fallback.");
      }
    }
  };

  // Run automatically when notification is newly received/added
  useEffect(() => {
    if (notifications.length > 0) {
      const latest = notifications[0];
      const match = latest.id.match(/\d+/);
      const itemTimestamp = match ? parseInt(match[0]) : Date.now();

      // Only alert if the message was generated AFTER the session started (not initial static ones)
      if (!latest.read && itemTimestamp > sessionStartTimeRef.current) {
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification(latest.title, {
              body: latest.message,
            });
          } catch (e) {
            console.error("Native push error:", e);
          }
        }
      }
    }
  }, [notifications]);

  // Firebase auth & permission error state
  const [firebaseError, setFirebaseError] = useState<string | null>(null);

  // -------------------------------------------------------------
  // FIREBASE SECURITY AUTH && LISTENERS
  // -------------------------------------------------------------
  useEffect(() => {
    if (!machineInfo) return;

    // Reset error on reconnect
    setFirebaseError(null);

    let unsubscribeMetrics: (() => void) | null = null;
    let unsubscribeControls: (() => void) | null = null;

    // Monitor Firebase Auth State and only subscribe when authenticated
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("Firebase Auth logged in successfully:", user.email);
        setUserEmail(user.email || "lihatjeje@gmail.com");

        const machinePath = `machines/${machineInfo.machineCode}`;
        const metricsRef = ref(rtdb, `${machinePath}/metrics`);
        const controlsRef = ref(rtdb, `${machinePath}/controls`);

        // Clean up previous listeners if user changed
        if (unsubscribeMetrics) unsubscribeMetrics();
        if (unsubscribeControls) unsubscribeControls();

        // Listen to Metrics
        unsubscribeMetrics = onValue(metricsRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setMetrics(data);
          } else {
            // Seed default metrics if empty
            const initialMetrics: SystemMetrics = {
              waterTemp: 27.4,
              phLevel: 7.1,
              waterLevel: 84,
              humidity: 62,
              fishCount: 28,
              plantHealth: 'Sehat & Prima'
            };
            set(metricsRef, initialMetrics).catch(err => {
              console.warn("Attempt to seed metrics skipped due to permissions:", err.message);
            });
            setMetrics(initialMetrics);
          }
        }, (error) => {
          console.warn("Firebase Metrics load error:", error);
          if (error.message?.toLowerCase().includes("permission") || 
              (error as any).code?.toLowerCase().includes("permission")) {
            setFirebaseError("permission_denied");
          }
        });

        // Listen to Controls
        unsubscribeControls = onValue(controlsRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setControls(data);
          } else {
            // Seed default controls if empty
            const initialControls: ControlsState = {
              waterPump: true,
              waterPumpSpeed: 75,
              uvLight: false,
              uvLightBrightness: 50,
              autoFeeder: true,
              feederFrequency: 8,
              feederAmount: 15
            };
            set(controlsRef, initialControls).catch(err => {
              console.warn("Attempt to seed controls skipped due to permissions:", err.message);
            });
            setControls(initialControls);
          }
        }, (error) => {
          console.warn("Firebase Controls load error:", error);
          if (error.message?.toLowerCase().includes("permission") || 
              (error as any).code?.toLowerCase().includes("permission")) {
            setFirebaseError("permission_denied");
          }
        });

      } else {
        console.log("No Firebase user found. Signing in with email and password...");
        signInWithEmailAndPassword(auth, "lihatjeje@gmail.com", "aqupon123")
          .catch((error) => {
            console.warn("Firebase Auth credentials login failed:", error);
            setFirebaseError("auth_failed");
          });
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeMetrics) unsubscribeMetrics();
      if (unsubscribeControls) unsubscribeControls();
    };
  }, [machineInfo]);

  // Telemetry Fluctuation Simulator (Writes to database if writable, otherwise falls back to purely local simulator)
  useEffect(() => {
    if (!machineInfo) return;

    const interval = setInterval(() => {
      setMetrics(prev => {
        const tempDiff = (Math.random() - 0.5) * 0.2;
        const phDiff = (Math.random() - 0.5) * 0.1;
        const levelDiff = Math.random() > 0.85 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        const humDiff = (Math.random() - 0.5) * 1;

        const newTemp = parseFloat(Math.max(20, Math.min(38, prev.waterTemp + tempDiff)).toFixed(1));
        const newPh = parseFloat(Math.max(4.0, Math.min(9.5, prev.phLevel + phDiff)).toFixed(2));
        const newLevel = Math.max(0, Math.min(100, prev.waterLevel + levelDiff));
        const newHum = Math.round(Math.max(20, Math.min(95, prev.humidity + humDiff)));

        let health = "Sehat & Prima";
        if (newPh < 6.2) health = "Kekurangan Nutrisi (Asam)";
        else if (newPh > 7.8) health = "Stres Zat Besi (Basa)";
        else if (newTemp > 31.5) health = "Agak Layu (Suhu Tinggi)";

        const updated: SystemMetrics = {
          waterTemp: newTemp,
          phLevel: newPh,
          waterLevel: newLevel,
          humidity: newHum,
          fishCount: prev.fishCount,
          plantHealth: health
        };

        // If firebase permissions are active and it is the demo machine, push to RTDB.
        // Otherwise, update ONLY local state to avoid console write errors.
        if (!firebaseError && machineInfo.machineCode === 'LKB-779-AQUAPONIC') {
          const machinePath = `machines/${machineInfo.machineCode}`;
          const metricsRef = ref(rtdb, `${machinePath}/metrics`);
          set(metricsRef, updated).catch(err => {
            console.warn("Simulation write suppressed:", err.message);
          });
        }

        return updated;
      });
    }, 8000); // 8 seconds updates are healthy and interactive

    return () => clearInterval(interval);
  }, [machineInfo, firebaseError]);

  // -------------------------------------------------------------
  // HANDLERS & ACTIONS
  // -------------------------------------------------------------

  const handleConnectMachine = (info: MachineInfo) => {
    setMachineInfo(info);
    setActiveTab('beranda');
    
    // Add connection success notification
    const newNotif: NotificationItem = {
      id: `conn-${Date.now()}`,
      title: "Mesin Terhubung Baru",
      message: `Berhasil tersambung ke mesin LihatKebunku dengan Kode Serial ${info.machineCode}. Sinkronisasi sensor dimulai.`,
      type: "success",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleDisconnect = () => {
    localStorage.removeItem('lkb_connected_machine');
    setMachineInfo(null);
  };

  const handleUpdateControls = (newControls: Partial<ControlsState>) => {
    setControls(prev => ({
      ...prev,
      ...newControls
    }));
  };

  const handleSaveControls = () => {
    if (!machineInfo) return;

    const machinePath = `machines/${machineInfo.machineCode}`;
    const controlsRef = ref(rtdb, `${machinePath}/controls`);

    // Save controls state directly to Firebase Realtime Database
    set(controlsRef, controls)
      .then(() => {
        const saveNotif: NotificationItem = {
          id: `save-${Date.now()}`,
          title: "Konfigurasi IoT Disinkronkan",
          message: "Setelan baru berhasil diperbarui secara instan ke database Firebase & controller ruang budidaya.",
          type: "success",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: false
        };
        setNotifications(prev => [saveNotif, ...prev]);
      })
      .catch((error) => {
        console.error("Firebase sync configuration failed:", error);
        const failNotif: NotificationItem = {
          id: `save-fail-${Date.now()}`,
          title: "Gagal Sinkronisasi IoT",
          message: `Gagal mengirim pengaturan ke database Firebase: ${error.message}`,
          type: "warning",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: false
        };
        setNotifications(prev => [failNotif, ...prev]);
      });
  };

  const handleSendMessageToAI = async (text: string): Promise<string> => {
    // Query Backend server API
    const response = await fetch('/api/ai/chat', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: text,
        history: chatHistory,
        metrics,
        controls
      })
    });

    if (!response.ok) {
      throw new Error("Gagal mengambil respon dari AI server");
    }

    const data = await response.json();
    return data.reply;
  };

  const handleMarkRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  const handleSimulateSensorError = (type: 'warning' | 'info' | 'success') => {
    let title = "";
    let message = "";
    let forceMetrics: Partial<SystemMetrics> = {};

    if (type === 'warning') {
      title = "⚠️ Peringatan: Tingkat pH Air Drop";
      message = "Sensor mendeteksi pH sirkulasi turun drastis ke angka 5.8 (Asam). Sistem menyarankan untuk menaburkan sedikit kapur dolomit organik atau matikan pakan berlebih.";
      
      forceMetrics = {
        phLevel: 5.8,
        plantHealth: "Kekurangan Nutrisi (Asam)"
      };
    } else if (type === 'info') {
      title = "ℹ️ Alarm: Persediaan Pakan Habis";
      message = "Sensor mekanik hopper pakan otomatis mendeteksi residu di bawah 50g. Silakan isi kembali pelet protein Anda!";
    } else {
      title = "✅ Status: pH Air Kembali Optimal";
      message = "Sensor mendeteksi pH air telah stabil kembali ke zona ideal 7.2. Filter biologis pengurai amonia berfungsi tanpa hambatan.";
      
      forceMetrics = {
        phLevel: 7.2,
        plantHealth: "Sehat"
      };
    }

    // Reflect simulated state in Firebase Database if connected
    if (machineInfo && Object.keys(forceMetrics).length > 0) {
      const metricsRef = ref(rtdb, `machines/${machineInfo.machineCode}/metrics`);
      update(metricsRef, forceMetrics).catch(err => {
        console.error("Failed to push simulation to Firebase Realtime Database:", err);
      });
    }

    const simulated: NotificationItem = {
      id: `sim-${Date.now()}`,
      title,
      message,
      type,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };

    setNotifications(prev => [simulated, ...prev]);
  };

  // Unread badge logic
  const unreadCount = notifications.filter(n => !n.read).length;

  if (!machineInfo) {
    return <LoginScreen onConnect={handleConnectMachine} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 selection:bg-emerald-200 select-none">
      
      {/* -------------------------------------------------------------
          DESKTOP SIDEBAR NAVIGATION (Hidden on Mobile)
         ------------------------------------------------------------- */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-emerald-100 min-h-screen p-6 shrink-0 justify-between">
        <div className="space-y-8">
          {/* Header Logo */}
          <Logo size="md" showText={true} />

          {/* Navigation Items */}
          <nav className="space-y-2">
            
            {/* Nav: Beranda */}
            <button
              onClick={() => setActiveTab('beranda')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'beranda'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15'
                  : 'text-emerald-900 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Home className="h-4.5 w-4.5" />
                <span>Beranda</span>
              </div>
            </button>

            {/* Nav: Kontrol */}
            <button
              onClick={() => setActiveTab('kontrol')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'kontrol'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15'
                  : 'text-emerald-900 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sliders className="h-4.5 w-4.5" />
                <span>Kontrol IoT</span>
              </div>
            </button>

            {/* Nav: AI Companion */}
            <button
              onClick={() => setActiveTab('ai')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer relative ${
                activeTab === 'ai'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15'
                  : 'text-emerald-900 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="h-4.5 w-4.5" />
                <span>AI Assistant</span>
              </div>
              <span className="bg-emerald-500 text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase scale-90">LIVE</span>
            </button>

            {/* Nav: Notifikasi */}
            <button
              onClick={() => setActiveTab('notifikasi')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'notifikasi'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15'
                  : 'text-emerald-900 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Bell className="h-4.5 w-4.5" />
                <span>Notifikasi</span>
              </div>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white font-mono text-[9px] px-2 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Nav: Profile */}
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15'
                  : 'text-emerald-900 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <User className="h-4.5 w-4.5" />
                <span>Profile</span>
              </div>
            </button>

          </nav>
        </div>

        {/* Desktop Footer Block: Machine state & Logout */}
        <div className="space-y-4">
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <span className="text-[9px] uppercase tracking-wider text-emerald-600 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span> Mesin Aktif
            </span>
            <span className="text-xs font-black text-emerald-900 block font-mono mt-1 mt-0.5 truncate">
              {machineInfo.machineCode}
            </span>
          </div>

          <button
            onClick={handleDisconnect}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-red-600 hover:bg-red-50 transition-all cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Putuskan Mesin</span>
          </button>
        </div>
      </aside>

      {/* -------------------------------------------------------------
          MAIN CONTENTS PANEL (Full screen padding, shifts with navigation)
         ------------------------------------------------------------- */}
      <div className="flex-grow flex flex-col min-h-screen">
        
        {/* Mobile Sticky Header */}
        <header className="md:hidden flex items-center justify-between bg-white border-b border-emerald-100 px-4 py-3 sticky top-0 z-40">
          <Logo size="sm" showText={true} />
          
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <button 
                onClick={() => setActiveTab('notifikasi')}
                className="relative p-2 rounded-xl bg-red-50 text-red-600"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>
            )}
            <button 
              onClick={() => setActiveTab('profile')}
              className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs"
            >
              {userEmail.charAt(0).toUpperCase()}
            </button>
          </div>
        </header>

        {/* Content Section container */}
        <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-8 transition-all">
          {activeTab === 'beranda' && (
            <BerandaView 
              metrics={metrics} 
              controls={controls} 
              notifications={notifications}
              onNavigate={(tab) => setActiveTab(tab as any)}
              firebaseError={firebaseError}
            />
          )}

          {activeTab === 'kontrol' && (
            <KontrolView 
              controls={controls} 
              onChange={handleUpdateControls}
              onSave={handleSaveControls}
            />
          )}

          {activeTab === 'ai' && (
            <AIView 
              metrics={metrics} 
              controls={controls} 
              onSendMessage={handleSendMessageToAI}
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
            />
          )}

          {activeTab === 'notifikasi' && (
            <NotifikasiView 
              notifications={notifications}
              onMarkRead={handleMarkRead}
              onMarkAllRead={handleMarkAllRead}
              onClearAll={handleClearAllNotifications}
              onSimulateError={handleSimulateSensorError}
              pushPermission={pushPermission}
              onRequestPermission={handleRequestPushPermission}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView 
              machineInfo={machineInfo}
              metrics={metrics}
              onDisconnect={handleDisconnect}
              userEmail={userEmail}
            />
          )}
        </main>

        {/* -------------------------------------------------------------
            MOBILE STICKY BOTTOM NAV BAR (Strict requirement, `md:hidden`)
           ------------------------------------------------------------- */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-emerald-100 shadow-xl px-2 py-1 flex items-center justify-around z-40">
          
          {/* Tab 1: Beranda */}
          <button
            onClick={() => setActiveTab('beranda')}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === 'beranda' ? 'text-emerald-600 font-bold' : 'text-slate-400'
            }`}
          >
            <Home className="h-5 w-5" />
            <span className="text-[10px] mt-0.5 font-medium leading-none">Beranda</span>
          </button>

          {/* Tab 2: Kontrol */}
          <button
            onClick={() => setActiveTab('kontrol')}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === 'kontrol' ? 'text-emerald-600 font-bold' : 'text-slate-400'
            }`}
          >
            <Sliders className="h-5 w-5" />
            <span className="text-[10px] mt-0.5 font-medium leading-none">Kontrol</span>
          </button>

          {/* Tab 3: AI Smart Companion */}
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === 'ai' ? 'text-emerald-600 font-bold' : 'text-slate-400'
            }`}
          >
            <Sparkles className="h-5 w-5" />
            <span className="text-[10px] mt-0.5 font-medium leading-none">AI</span>
          </button>

          {/* Tab 4: Notifikasi */}
          <button
            onClick={() => setActiveTab('notifikasi')}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer relative ${
              activeTab === 'notifikasi' ? 'text-emerald-600 font-bold' : 'text-slate-400'
            }`}
          >
            <Bell className="h-5 w-5" />
            <span className="text-[10px] mt-0.5 font-medium leading-none">Notifikasi</span>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-4 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>

          {/* Tab 5: Profile */}
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === 'profile' ? 'text-emerald-600 font-bold' : 'text-slate-400'
            }`}
          >
            <User className="h-5 w-5" />
            <span className="text-[10px] mt-0.5 font-medium leading-none">Profile</span>
          </button>

        </nav>
      </div>

    </div>
  );
}
