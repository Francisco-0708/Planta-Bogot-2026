require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT || 8080;
const NODE_ENV = process.env.NODE_ENV || "dev";
const API_KEY = process.env.API_KEY;

app.get("/", (req, res) => {
  const estadoSeguridad = API_KEY
    ? "🔒 CONFIGURADA Y SEGURA"
    : "🔓 NO CONFIGURADA (PRECAUCIÓN)";

  res.send(`
    --- SISTEMA INDUSTRIAL: REPORTE DE CONFIGURACIÓN ---
    ----------------------------------------------------
    Puerto de Red Mapeado: ${PORT}
    Entorno de Operación:  [${NODE_ENV.toUpperCase()}]
    Estado de la API_KEY:  ${estadoSeguridad}
  `);
});

if (NODE_ENV === "production" && !API_KEY) {
  console.log(
    "ERROR CRÍTICO: ¡No se puede pasar a PRODUCCIÓN sin la API_KEY externa!"
  );
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`🚀 Servidor listo. Variables cargadas.`);
});
