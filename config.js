// config.js
// Configuración central de NexusPay / FINNEX - Luci
// Pega aquí las CLAVES NUEVAS después de revocar las que compartiste.

window.CONFIG = {
  // SUPABASE (este HTML todavía no realiza consultas a Supabase)
  SUPABASE_URL: "https://TU-PROYECTO.supabase.co",
  SUPABASE_ANON_KEY: "REEMPLAZA_CON_TU_SUPABASE_ANON_KEY",

  // API KEYS: usa claves NUEVAS, no las que publicaste en el chat.
  GEMINI_API_KEY: "",
  GROQ_API_KEY: "REEMPLAZA_CON_TU_CLAVE_GROQ",
  ELEVENLABS_API_KEY: "REEMPLAZA_CON_TU_CLAVE_ELEVENLABS",

  // GEMINI (reservado; Luci usa Groq actualmente)
  MODELO_GEMINI: "gemini-3.5-flash-lite",
  URL_GEMINI: "https://generativelanguage.googleapis.com/v1beta/models/",

  // GROQ
  URL_GROQ: "https://api.groq.com/openai/v1/chat/completions",
  MODELO_GROQ: "openai/gpt-oss-120b",

  // ELEVENLABS
  ELEVENLABS_VOICE_ID: "EXAVITQu4vr4xnSDxMaL",
  ELEVENLABS_MODEL: "eleven_multilingual_v2",

  // ASISTENTE
  ASISTENTE_NOMBRE: "Luci",
  ASISTENTE_ROL: "Asistente virtual de NexusPay",
  ASISTENTE_AVATAR: "💜",
  ASISTENTE_SALUDO: "¡Hola! Soy Luci, tu asistente de FINNEX. ¿En qué te ayudo hoy?"
};
