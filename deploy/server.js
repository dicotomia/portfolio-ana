/* Servidor estático para anavarro.de
   Sin framework de aplicación: solo Express y archivos.

   Uso local:   node deploy/server.js
   En el VPS:   STATIC_ROOT=/var/www/anavarro node server.js
*/

const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.resolve(process.env.STATIC_ROOT || path.join(__dirname, ".."));

app.disable("x-powered-by");
app.set("etag", true);

app.use(function (req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader(
    "Permissions-Policy",
    "geolocation=(), microphone=(), camera=(), interest-cohort=()"
  );
  next();
});

const staticOptions = {
  extensions: ["html"],
  setHeaders: function (res, filePath) {
    if (/\.(html)$/.test(filePath)) {
      res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
    } else if (/[\\/](assets|v0)[\\/]/.test(filePath)) {
      res.setHeader("Cache-Control", "public, max-age=604800");
    } else {
      res.setHeader("Cache-Control", "public, max-age=86400");
    }
  }
};

app.use(express.static(ROOT, staticOptions));

// 404 propio
app.use(function (req, res) {
  const notFound = path.join(ROOT, "404.html");
  if (fs.existsSync(notFound)) {
    res.status(404).sendFile(notFound);
  } else {
    res.status(404).type("text/plain").send("404 — no encontrado");
  }
});

app.listen(PORT, function () {
  console.log("anavarro.de escuchando en el puerto " + PORT);
  console.log("Raíz estática: " + ROOT);
});
