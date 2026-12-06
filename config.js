// config.js
// Configuración central de NexusPay / FINNEX - Luci
// Pega aquí las CLAVES NUEVAS después de revocar las que compartiste.

window.CONFIG = {
  // SUPABASE (este HTML todavía no realiza consultas a Supabase)
  SUPABASE_URL: "https://qoyfgxqsswlzpiriidwy.supabase.c",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFveWZneHFzc3dsenBpcmlpZHd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEzMzUzMTIsImV4cCI6MjEwNjkxMTMxMn0.Ml2Qpfd3ct6du_QdV5CfSFvHCAuIil0xo8r84wEPHiw",

  // API KEYS: usa claves NUEVAS, no las que publicaste en el chat.
  GEMINI_API_KEY: "AQ.Ab8RN6JmubjqgApHOaHJfmSz4x13IdgG7keieh7mJ3D4m_MmfA",
  ELEVENLABS_API_KEY: "16cdfb0c6a34b648495e9f1e46a15d82079155104af48c4b209922b410765e50",

  // GEMINI (motor activo de Luci)
  MODELO_GEMINI: "gemini-3.8-flash",
  URL_GEMINI: "https://generativelanguage.googleapis.com/v1beta/models/",

  // ELEVENLABS
  ELEVENLABS_VOICE_ID: "EXAVITQu4vr4xnSDxMaL",
  ELEVENLABS_MODEL: "eleven_multilingual_v2",

  // ASISTENTE
  ASISTENTE_NOMBRE: "Luci",
  ASISTENTE_ROL: "Asistente virtual de NexusPay",
  ASISTENTE_AVATAR: "💜",
  ASISTENTE_SALUDO: "¡Hola! Soy Luci, tu asistente de FINNEX. ¿En qué te ayudo hoy?"
};
