import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.static('public'));

const PORT = 3000;

/* GEMINI AI */

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

/* ROUTE CHAT */

app.post('/chat', async (req, res) => {

  try {

    const { message } = req.body;

    console.log('PERTANYAAN USER: ', message);

    /* REQUEST KE GEMINI */

    const response = await ai.models.generateContent({

      model: 'gemini-2.5-flash',

      contents: `
      Kamu adalah chatbot Rumah Sakit modern.

      Aturan menjawab:

      - Jawab singkat dan jelas
      - Gunakan bahasa Indonesia yang sopan
      - Gunakan format poin jika diperlukan
      - Jangan terlalu panjang
      - Jangan memberikan diagnosis medis
      - Fokus membantu pasien
      - Gunakan emoji seperlunya

      Contoh jawaban:

      👨‍⚕️ Jadwal dokter hari ini:

      • Poli Umum → 08.00 - 14.00
      • Poli Anak → 09.00 - 12.00
      • Poli Jantung → 13.00 - 17.00

      Silakan lakukan pendaftaran melalui loket atau aplikasi 😊

      Pertanyaan pasien:
      ${message}
      `,

      config: {
        maxOutputTokens: 200
      }

    });

    console.log('RESPONSE GEMINI BERHASIL');

    const text = response.text;

    /* KIRIM KE FRONTEND */

    res.json({
      reply: text
    });

  } catch (error) {

    console.log('ERROR GEMINI:', error);

    let errorMessage =
      'Terjadi kesalahan server.';

    /* ERROR 503 */

    if (error.status === 503) {

      errorMessage =
        '🤖 Server AI sedang sibuk. Silakan coba lagi beberapa saat.';

    }

    /* ERROR API KEY */

    else if (error.status === 400) {

      errorMessage =
        '🔑 API Key Gemini tidak valid.';

    }

    /* ERROR INTERNET */

    else if (error.code === 'ENOTFOUND') {

      errorMessage =
        '🌐 Koneksi internet bermasalah.';

    }

    /* RESPONSE ERROR */

    res.status(500).json({
      reply: errorMessage
    });

  }

});

/* SERVER */

app.listen(PORT, () => {

  console.log(`
========================================
🏥 CHATBOT RUMAH SAKIT BERJALAN
🌐 http://localhost:${PORT}
========================================
  `);

});