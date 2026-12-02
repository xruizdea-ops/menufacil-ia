const Anthropic = require("@anthropic-ai/sdk");
const { promptMenuSemanal, limpiarJSON } = require("../lib/prompts");

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }
  try {
    const settings = req.body;
    const prompt = promptMenuSemanal(settings);

    const respuesta = await anthropic.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 4000,
      messages: [{ role: "user", content: prompt }],
    });

    const texto = respuesta.content[0].text;
    const json = JSON.parse(limpiarJSON(texto));
    res.status(200).json(json);
  } catch (err) {
    console.error("Error generando menú:", err);
    res.status(500).json({ error: "No se pudo generar el menú. Inténtalo de nuevo." });
  }
};
