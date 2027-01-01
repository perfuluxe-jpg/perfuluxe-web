/* =========================================================
   CONFIGURACIÓN DE PERFU LUXE (la usan la tienda y el panel)
   ========================================================= */
window.PL_CONFIG = {
  // WhatsApp que recibe los pedidos: 549 + área sin 0 + número sin 15
  WHATSAPP: "5491166864918",

  // Canal de WhatsApp (novedades y ofertas). Vacío = no se muestra.
  CANAL_WHATSAPP: "https://whatsapp.com/channel/0029VbCODueGzzKRoJJa9Q0r",

  // Cartel "Llega antes de Nochebuena": hasta cuándo se toman pedidos (hora argentina).
  // A esa hora desaparece solo. Vacío = no se muestra.
  NOCHEBUENA_HASTA: "2026-12-24T16:00:00-03:00",

  // Envío gratis a sucursal en el mayorista: desde cuántos perfumes y desde qué fecha (hora argentina).
  // Para sacarlo (cartel incluido), poné 0 en ENVIO_GRATIS_PERFUMES.
  ENVIO_GRATIS_PERFUMES: 5,
  ENVIO_GRATIS_DESDE: "2027-01-01T00:00:00-03:00",

  // Datos de Supabase (Project Settings > API). Si quedan vacíos,
  // la tienda muestra el catálogo guardado dentro de index.html.
  SUPABASE_URL: "https://sxcbuwmqazwmjbdqrwwb.supabase.co",
  SUPABASE_KEY: "sb_publishable_MSgbyYYk6QlicxKjmTyGSA_kV9v47pV",   // la clave "anon public" (es pública, no pasa nada si se ve)
};
