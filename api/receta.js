const Anthropic = require("@anthropic-ai/sdk");
const { promptReceta, limpiarJSON } = require("../lib/prompts");

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }
  try {
    const { nombre, comensales } = req.body;
    const prompt = promptReceta(nombre, comensales);

    const respuesta = await anthropic.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    });

    const texto = respuesta.content[0].text;
    const json = JSON.parse(limpiarJSON(texto));
    res.status(200).json({ ...json, nombre, comensales });
  } catch (err) {
    console.error("Error generando receta:", err);
    res.status(500).json({ error: "No se pudo generar la receta. Inténtalo de nuevo." });
  }
};
