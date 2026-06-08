import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Initialize environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON body parser
  app.use(express.json());

  // Set up API routes FIRST
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Chat Route with Gemini Support
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { message, history = [], metrics, controls } = req.body;

      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Check for Gemini API client
      const apiKey = process.env.GEMINI_API_KEY;
      
      if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.trim() !== '') {
        try {
          const ai = new GoogleGenAI({
            apiKey,
            httpOptions: {
              headers: {
                'User-Agent': 'aistudio-build',
              },
            },
          });

          // Build contents history
          const contents = [];
          for (const item of history) {
            contents.push({
              role: item.role === 'user' ? 'user' : 'model',
              parts: [{ text: item.text }],
            });
          }
          // Add current message
          contents.push({
            role: 'user',
            parts: [{ text: message }],
          });

          // Construct system instructions based on IoT metrics
          const waterTempText = metrics ? `${metrics.waterTemp}°C` : 'N/A';
          const phText = metrics ? metrics.phLevel : 'N/A';
          const levelText = metrics ? `${metrics.waterLevel}%` : 'N/A';
          const humText = metrics ? `${metrics.humidity}%` : 'N/A';

          const pumpText = controls ? (controls.waterPump ? `Menyala (Kekuatan: ${controls.waterPumpSpeed}%)` : 'Mati') : 'N/A';
          const uvText = controls ? (controls.uvLight ? `Menyala (Kecerahan: ${controls.uvLightBrightness}%)` : 'Mati') : 'N/A';
          const feederText = controls ? (controls.autoFeeder ? `Menyala (Setiap ${controls.feederFrequency} jam, porsi: ${controls.feederAmount}g)` : 'Mati') : 'N/A';

          const systemInstruction = `Anda adalah LihatKebunku AI Smart Companion, asisten ahli aquaponics, hidroponik, dan budidaya ikan modern (misalnya ikan nila, mas, lele, tanaman selada, kangkung, mint, bayam).

Kondisi sensor IoT LihatKebunku pengguna saat ini:
- Suhu Air: ${waterTempText} (Ideal: 24 - 30°C)
- pH Air: ${phText} (Ideal: 6.5 - 7.5)
- Ketinggian Air: ${levelText} (Ideal: > 70%)
- Kelembaban Udara: ${humText} (Ideal: 50% - 80%)

Status Kontrol Alat saat ini:
- Pompa Air: ${pumpText}
- Lampu UV Penumbuh/Filter: ${uvText}
- Pemberi Pakan Otomatis (Auto Feeder): ${feederText}

Aturan Penulisan Jawaban Anda:
1. Jawab secara ringkas, asyik, informatif, dan solutif dalam Bahasa Indonesia yang santun tetapi komunikatif dan bersemangat.
2. Analisis parameter di atas jika ditanya atau jika ada parameter berbahaya (misal pH < 6.0 atau > 8.0, suhu air > 33°C, ketinggian air < 50%). Berikan rekomendasi tindakan spesifik.
3. Selalu dukung perkebunan aquaponics urban farming LihatKebunku dan buat pengguna merasa aman. Jangan memberikan kode pemrograman atau jargon sains yang berlebihan kecuali diperlukan.
4. Gunakan format markdown yang rapi (bold, bullet, dsb).`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash',
            contents,
            config: {
              systemInstruction,
              temperature: 0.7,
            },
          });

          const replyText = response.text || 'Maaf, saya tidak dapat memahami pesan tersebut.';
          return res.json({ reply: replyText });
        } catch (sdkError: any) {
          console.error('Error calling Google GenAI SDK:', sdkError);
          // Fall back gracefully to simulator if API fails
        }
      }

      // -------------------------------------------------------------
      // GRACEFUL LOCAL BACKUP (Smart Simulated Mode)
      // -------------------------------------------------------------
      const text = message.toLowerCase();
      let reply = '';

      // IoT Metrics-based intelligence
      const waterTemp = metrics ? metrics.waterTemp : 27.5;
      const phLevel = metrics ? metrics.phLevel : 7.2;
      const waterLevel = metrics ? metrics.waterLevel : 85;
      const humidity = metrics ? metrics.humidity : 65;

      const isPhLow = phLevel < 6.5;
      const isPhHigh = phLevel > 7.5;
      const isTempHigh = waterTemp > 31;
      const isTempLow = waterTemp < 23;
      const isWaterLow = waterLevel < 60;

      if (text.includes('suhu') || text.includes('temperatur')) {
        reply = `Suhu air kolam Anda saat ini adalah **${waterTemp}°C**. 
        ${isTempHigh 
          ? '⚠️ **Suhu ini terlalu panas!** Suhu di atas 31°C bisa mengurangi kadar oksigen air dan membuat ikan nila stres. Sebaiknya nyalakan pompa aerator lebih kencang atau tambahkan penaung agar kolam terhindar dari terik matahari langsung.' 
          : isTempLow 
          ? '⚠️ **Suhu ini dingin!** Nafsu makan ikan cenderung turun. Pastikan Lampu UV/Pemanas dalam kondisi hidup atau periksa insulasi kolam.'
          : '✅ **Suhu air optimal!** Rentang ini sangat ideal untuk pertumbuhan tanaman kangkung/selada dan metabolisme ikan yang lancar.'}`;
      } else if (text.includes('ph') || text.includes('asam') || text.includes('basa')) {
        reply = `Kadar pH air Anda saat ini adalah **${phLevel}**. 
        ${isPhLow 
          ? '⚠️ **pH air cenderung asam!** Keasaman tinggi (di bawah 6.5) bisa menghambat penyerapan unsur hara oleh kangkung/selada dan mengiritasi kulit ikan. Coba kurangi pakan berlebih (penyebab amonia) dan periksa filter biologis.' 
          : isPhHigh 
          ? '⚠️ **pH air cenderung basa!** pH di atas 7.5 menyulitkan penyerapan zat besi oleh tanaman dan memicu amonia beracun bagi ikan. Anda bisa menambahkan sedikit air bersih atau senyawa pengkondisi air organik alami.' 
          : '✅ **pH air sangat netral dan bagus!** Di angka ini, bakteri pengurai dapat mengubah amonia ikan menjadi nitrat yang sangat lezat bagi nutrisi tanaman.'}`;
      } else if (text.includes('air') || text.includes('level') || text.includes('ketinggian')) {
        reply = `Ketinggian air kolam Anda saat ini berada di level **${waterLevel}%**. 
        ${isWaterLow 
          ? '⚠️ **Volume air berkurang drastis!** Segera isi ulang air untuk menjaga kelancaran sirkulasi pompa dan memastikan ikan Anda tidak kehabisan ruang gerak.' 
          : '✅ **Ketinggian air dalam batas aman.** Aliran air bersirkulasi dengan baik ke akar tanaman.'}`;
      } else if (text.includes('pakan') || text.includes('makan') || text.includes('ikan')) {
        const feederStatus = controls?.autoFeeder ? `aktif (setiap ${controls.feederFrequency} jam, porsi ${controls.feederAmount}g)` : 'nonaktif';
        reply = `Sistem pakan otomatis LihatKebunku saat ini **${feederStatus}**. 
        
        **Tips Pakan Ikan Nila & Mas:**
        1. Beri makan berkisar 2-3% dari total bobot ikan per hari.
        2. Gunakan pelet berkadar protein 28-32% untuk mempercepat pertumbuhan tanaman dari nitrat kolam.
        3. Jika pakan tidak habis dalam 5 menit, segera kurangi durasi/porsi agar filter air tidak kotor dan pH tidak drop!`;
      } else if (text.includes('tanaman') || text.includes('kebun') || text.includes('selada') || text.includes('kangkung')) {
        reply = `Kelembaban sekitar kebun saat ini berkisar **${humidity}%** dengan kepekatan pH tumbuh **${phLevel}**. 

        **Rekomendasi Tanaman Aquaponics Anda:**
        - **Kangkung:** Sangat rakus hara, suka sinar matahari langsung, dan tumbuh cepat sekali.
        - **Selada:** Menyukai suhu air yang sejuk (di bawah 28°C) dan naungan ringan agar daunnya tidak pahit dan layu.
        
        *Saran:* Jaga sirkulasi pompa air agar akar selalu terendam filtrasi air kolam yang membawa nitrat bernutrisi tinggi.`;
      } else if (text.includes('halo') || text.includes('hai') || text.includes('pagi') || text.includes('siang') || text.includes('sore') || text.includes('malam') || text.includes('tanya')) {
        reply = `Halo! Selamat bertemu di **LihatKebunku AI Smart Companion**! 🌿🐟 

Saya siap menemani Anda memantau dan merawat kebun aquaponics pintar Anda. Anda bisa menanyakan hal berikut ke saya:
1. *"Bagaimana kondisi pH air saya saat ini?"*
2. *"Apakah suhu kolam saya sehat untuk ikan?"*
3. *"Tips merawat tanaman selada dan kangkung."*
4. *"Cara mengatur pakan otomatis."*

Data sensor terkini Anda: Suhu **${waterTemp}°C**, pH **${phLevel}**, Air **${waterLevel}%**. Silakan tanyakan apa saja!`;
      } else {
        reply = `Pertanyaan yang bagus sekali tentang aquaponics! 
        
Berdasarkan pembacaan sistem LihatKebunku terkini (Suhu Air: **${waterTemp}°C**, pH: **${phLevel}**, Ketinggian Air: **${waterLevel}%**):
- **Saran Tanaman**: Pastikan Lampu UV ${controls?.uvLight ? 'Membantu proses fotosintesis' : 'perlu dihidupkan jika kurang cahaya matahari'}.
- **Saran Kolam**: Aliran pompa air berada di angka optimal ${controls?.waterPumpSpeed}%. 

Apakah ada keluhan spesifik pada daun tanaman yang menguning atau kesehatan berenang ikan Anda?`;
      }

      // Add a slight delay for realistic chat feel
      setTimeout(() => {
        res.json({ reply });
      }, 300);

    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: 'Failed to process AI chat. Please try again.' });
    }
  });

  // Serve static files in production / Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LihatKebunku dev server started on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start LihatKebunku server:', error);
});
