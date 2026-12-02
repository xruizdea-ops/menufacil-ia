// Funciones compartidas por los endpoints de /api.
// Mismo contenido que las usadas en la versión Artifact, sin cambios de lógica.

function promptMenuSemanal(settings) {
  const camposDesayuno = settings.incluirDesayunos
    ? '"desayuno": {"nombre": string, "tiempo": number, "coste": number, "aprovecha": string|null},\n      ' : "";
  return `Eres un chef y nutricionista español experto en menús semanales caseros y económicos.

Genera un menú semanal completo (lunes a domingo) de comida y cena${settings.incluirDesayunos ? " y desayuno" : ""} para ${settings.comensales} persona(s).
Presupuesto semanal aproximado: ${settings.presupuesto} €.
Tiempo máximo de cocina entre semana: ${settings.tiempoMax === "45+" ? "45 minutos o más" : settings.tiempoMax + " minutos"}.
Preferencias o restricciones: ${settings.preferencias.length ? settings.preferencias.join(", ") : "ninguna en particular"}.
El usuario ya tiene en casa: "${settings.nevera || "nada en particular"}".

Optimiza los ingredientes perecederos para que se reutilicen en al menos 2-3 platos distintos de la semana y así reducir el desperdicio. Cocina española/mediterránea casera, variada y realista.

Responde ÚNICAMENTE con JSON válido, sin texto adicional ni bloques de markdown, con esta forma exacta:
{
  "dias": [
    {
      "dia": "Lunes",
      ${camposDesayuno}"comida": {"nombre": string, "tiempo": number, "coste": number, "aprovecha": string|null},
      "cena": {"nombre": string, "tiempo": number, "coste": number, "aprovecha": string|null}
    }
  ],
  "listaCompra": [
    {"seccion": "Frutería y verdulería", "items": [{"nombre": string, "cantidad": string, "yaEnCasa": boolean}]},
    {"seccion": "Carnicería y pescadería", "items": [{"nombre": string, "cantidad": string, "yaEnCasa": boolean}]},
    {"seccion": "Lácteos y huevos", "items": [{"nombre": string, "cantidad": string, "yaEnCasa": boolean}]},
    {"seccion": "Despensa y varios", "items": [{"nombre": string, "cantidad": string, "yaEnCasa": boolean}]}
  ]
}
El array "dias" debe tener exactamente 7 objetos, de Lunes a Domingo en ese orden. "tiempo" en minutos (número). "coste" coste estimado por ración en euros (número). "aprovecha" indica brevemente qué ingrediente comparte con otro plato de la semana (ej. "Aprovecha el calabacín") o null. En "listaCompra", "cantidad" debe incluir unidad y sumar ya las cantidades repetidas de todos los platos de la semana; "yaEnCasa" debe ser true solo para ingredientes que coincidan con lo que el usuario ya tiene en casa.`;
}

function promptCambiarPlato(settings, menu, diaIdx, tipoComida) {
  return `Eres un chef español. El usuario ya tiene este menú semanal planificado:
${menu.dias.map(d => `${d.dia}: comida - ${d.comida.nombre}; cena - ${d.cena.nombre}${d.desayuno ? "; desayuno - " + d.desayuno.nombre : ""}`).join("\n")}

Sustituye SOLO el plato de "${tipoComida}" del día "${menu.dias[diaIdx].dia}" por otro plato distinto y variado, manteniendo coherencia con los ingredientes del resto de la semana (reutiliza ingredientes ya usados cuando tenga sentido) y respetando estas condiciones: ${settings.comensales} persona(s), presupuesto ajustado, tiempo máximo ${settings.tiempoMax === "45+" ? "45 minutos o más" : settings.tiempoMax + " minutos"}, preferencias: ${settings.preferencias.length ? settings.preferencias.join(", ") : "ninguna en particular"}.

Responde ÚNICAMENTE con JSON válido con esta forma exacta, sin texto adicional:
{"nombre": string, "tiempo": number, "coste": number, "aprovecha": string|null}`;
}

function promptReceta(nombrePlato, comensales) {
  return `Eres un chef español. Genera la receta completa para el plato "${nombrePlato}", calculada exactamente para ${comensales} comensal(es).

Responde ÚNICAMENTE con JSON válido, sin texto adicional ni markdown, con esta forma exacta:
{
  "nombre": "${nombrePlato}",
  "tiempoPrepActivo": number,
  "tiempoCoccion": number,
  "utensilios": [string],
  "ingredientes": [{"nombre": string, "cantidad": string}],
  "pasos": [string],
  "consejo": string
}
"tiempoPrepActivo" y "tiempoCoccion" en minutos. Las cantidades de "ingredientes" deben estar calculadas exactamente para ${comensales} comensal(es), con unidades claras (g, ml, unidades, cucharadas...). "pasos" deben ser claros, numerados en el orden del array, concretos y fáciles de seguir. "consejo" debe ser un consejo práctico de sustitución o conservación, en una o dos frases.`;
}

function limpiarJSON(texto) {
  let t = texto.trim();
  t = t.replace(/^```(json)?/i, "").replace(/```$/, "").trim();
  return t;
}

module.exports = { promptMenuSemanal, promptCambiarPlato, promptReceta, limpiarJSON };
