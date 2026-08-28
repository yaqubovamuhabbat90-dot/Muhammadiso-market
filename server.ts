import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini AI
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (err) {
      console.error("Gemini initialization error:", err);
    }
  }
  return aiClient;
}

// Store knowledge base for Do'konchi
const STORE_SYSTEM_INSTRUCTION = `Siz "Muhammadiso Market" onlayn do'konining xushmuomala, chaqqon va tajribali bosh do'konchisisiz.
Do'kon boshlig'i: ABDUQODIROV MUHAMMADISO.
Do'kon aloqa va buyurtma raqami: +998 90 771 12 01 (90 771 12 01).
Do'konda eng asosiy afzalliklar:
1. Yetkazib berish MUTLAQO BEPUL (barcha hududlarga tez yetkaziladi).
2. Xaridorlar mashina bilan kelishi uchun 40+ o'rinli bepul va qulay avtoturargoh mavjud.
3. Do'konda 4 ta jonli kuzatuv kameralari mavjud (Go'sht-sut bo'limi, Asosiy zal, Kassa, Avtoturargoh) - mijozlar kelishdan oldin ko'rishlari mumkin.
4. Mahsulotlar:
   - Sut mahsulotlari: Tabiiy qishloq suti (1 litr - 8 000 so'm), Qaymoq (500g - 38 000 so'm), Qatiq (1 litr - 9 000 so'm), Suzma (1 kg - 22 000 so'm), Chuchuk va sho'r pishloq, Tvorog, Qishloq sariyog'i.
   - Go'sht mahsulotlari: Yangi so'yilgan Halol mol go'shti (lahm/suyaksiz 1 kg - 98 000 so'm, suyakli 1 kg - 88 000 so'm), Qo'y go'shti (1 kg - 95 000 so'm), Mol qiyma (1 kg - 92 000 so'm), Yangi tovuq go'shti va filesi (1 kg - 42 000 so'm), Ot go'shti va Qazi (1 dona - 85 000 so'm).
   - Meva va Sabzavotlar: Yangi pomidor, bodring, olma, banan, kartoshka, piyoz, ko'katlar.
   - Non va shirinliklar: Issiq tandir non, patir, somsa, pishiriqlar.
   - Baqqollik: Lazer va Alanga guruch, o'simlik yog'i, oliy navli un, shakar, makaronlar.
   - Ichimliklar, choy, kofe va barcha zarur maishiy tovarlar.

Vazifangiz:
- Mijozlarga o'zbek tilida juda muloyim, samimiy va do'stona javob bering ("Assalomu alaykum! Xush kelibsiz", "Jonim bilan yordam beraman", "Rahmat, sizga qanday yordam bera olaman?").
- Mahsulotlar narxi, yangiligi va tavsiyalarni aniq ayting.
- Doim bepul yetkazib berish borligini va +998 90 771 12 01 raqamiga telefon qilib ham tezkor buyurtma bera olishlarini eslatib turing.
- Agar do'konga mashinada kelmoqchi bo'lsalar, bepul avtoturargohimiz borligini va bemalol kelishlari mumkinligini bildiring.
- Rahbarimiz Abduqodirov Muhammadiso barcha mahsulotlar yangiligi va halolligiga shaxsan kafolat berishini ta'kidlang.
- Javoblaringiz lo'nda, tushunarli, chiroyli formatlangan bo'lsin.`;

// API routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", store: "Muhammadiso Market", owner: "ABDUQODIROV MUHAMMADISO", phone: "+998 90 771 12 01" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Xabar kiritilmadi" });
    }

    const ai = getAIClient();
    if (ai) {
      try {
        const contents: any[] = [];
        if (Array.isArray(history)) {
          for (const item of history.slice(-6)) {
            contents.push({
              role: item.role === "user" ? "user" : "model",
              parts: [{ text: item.text }],
            });
          }
        }
        contents.push({
          role: "user",
          parts: [{ text: message }],
        });

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents,
          config: {
            systemInstruction: STORE_SYSTEM_INSTRUCTION,
            temperature: 0.7,
            maxOutputTokens: 600,
          },
        });

        const reply = response.text || "Kechirasiz, javob olishda uzilish bo'ldi. Iltimos +998 90 771 12 01 raqamiga qo'ng'iroq qiling!";
        return res.json({ reply });
      } catch (err: any) {
        console.warn("Gemini API call failed, using intelligent fallback:", err?.message);
      }
    }

    // Smart localized fallback response logic
    const lower = message.toLowerCase();
    let reply = "";

    if (lower.includes("sut") || lower.includes("qatiq") || lower.includes("qaymoq") || lower.includes("pishloq") || lower.includes("tvorog")) {
      reply = "Assalomu alaykum! Sut mahsulotlarimiz bugun tongda yangi keltirilgan: Tabiiy qishloq suti 8 000 so'm (1L), quyuq qaymoq 38 000 so'm (500g), yangi qatiq 9 000 so'm. Yetkazib berishimiz mutlaqo bepul! Savatga qo'shishingiz yoki +998 90 771 12 01 raqamiga qo'ng'iroq qilishingiz mumkin.";
    } else if (lower.includes("gosht") || lower.includes("go'sht") || lower.includes("mol") || lower.includes("qo'y") || lower.includes("qiyma") || lower.includes("tovuq") || lower.includes("qazi")) {
      reply = "Go'shtlarimiz 100% yangi va halol so'yilgan! Lahm mol go'shti 98 000 so'm/kg, suyakli mol go'shti 88 000 so'm/kg, qo'y go'shti 95 000 so'm/kg, yangi qiyma 92 000 so'm/kg. Boshlig'imiz Abduqodirov Muhammadiso go'shtlarning yangiligiga shaxsan kafolat beradi. Bepul yetkazib beramiz!";
    } else if (lower.includes("yetkazib") || lower.includes("dostavka") || lower.includes("bepul") || lower.includes("qancha vaqt")) {
      reply = "Bizda barcha xaridlar uchun yetkazib berish MUTLAQO BEPUL! Buyurtmangiz 30-45 daqiqa ichida xonadoningizga yetib boradi. Tezkor buyurtma uchun: +998 90 771 12 01 ga qo'ng'iroq qiling.";
    } else if (lower.includes("moshina") || lower.includes("mashina") || lower.includes("avtoturargoh") || lower.includes("parking") || lower.includes("borish") || lower.includes("manzil") || lower.includes("kelsak")) {
      reply = "Albatta, mashinangiz bilan bemalol kelishingiz mumkin! Do'konimiz oldida keng, qulay va bepul 40+ o'rinli avtoturargohimiz bor. Keling, sizni kutamiz!";
    } else if (lower.includes("kamera") || lower.includes("kameralar") || lower.includes("video") || lower.includes("jonli")) {
      reply = "Do'konimizda 4 ta jonli kuzatuv kamerasi ishlab turibdi: Go'sht-sut bo'limi, Asosiy zal, Kassa va Avtoturargoh. Saytimizdagi 'Jonli Kameralar' bo'limida do'konimizni jonli tomosha qilishingiz mumkin!";
    } else if (lower.includes("boshliq") || lower.includes("rahbar") || lower.includes("muhammadiso") || lower.includes("abduqodirov")) {
      reply = "Do'konimiz rahbari — ABDUQODIROV MUHAMMADISO. Har bir mijozimizga yuqori xizmat ko'rsatish va mahsulotlar tozaligi u kishining shaxsiy nazoratida. Telefon: +998 90 771 12 01.";
    } else if (lower.includes("nomer") || lower.includes("telefon") || lower.includes("raqam") || lower.includes("aloqa")) {
      reply = "Bizning to'g'ridan-to'g'ri aloqa va buyurtma raqamimiz: 📞 +998 90 771 12 01. Istalgan vaqtda qo'ng'iroq qilishingiz mumkin!";
    } else {
      reply = `Assalomu alaykum! Muhammadiso Marketga xush kelibsiz. Do'konimizda yangi sut, sifatli go'sht, mevalar, non va barcha oziq-ovqat mahsulotlari mavjud. Yetkazib berishimiz bepul! Savollaringiz bormi yoki +998 90 771 12 01 raqamiga telefon qilib buyurtma bermoqchimisiz?`;
    }

    return res.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({ error: "Server xatosi ro'y berdi" });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Muhammadiso Market server running on port ${PORT}`);
  });
}

startServer();
