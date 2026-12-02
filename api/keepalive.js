// Mantém o Supabase acordado: no plano grátis ele pausa depois de 7 dias sem uso.
// A Vercel chama isto uma vez por dia (ver vercel.json → crons).
const SB_URL = 'https://mbdsegwprcqakumrcjxh.supabase.co';
const SB_KEY = 'sb_publishable_-Jl9sAlSdGP34wCSAsYauA_we5wQ337'; // chave pública

module.exports = async (req, res) => {
  try {
    const r = await fetch(`${SB_URL}/rest/v1/site?select=id&limit=1`, { headers: { apikey: SB_KEY } });
    res.statusCode = r.ok ? 200 : 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: r.ok, status: r.status, at: new Date().toISOString() }));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ ok: false, error: String(e.message || e) }));
  }
};
