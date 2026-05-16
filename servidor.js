const express = require("express");
const cors = require("cors");
const app = express();
const path = require("path");
const PORT = 4000;
app.use(cors());

//SERVIR DE ARCHIVOS ESTÁTICOS (HTML, CSS ,JS)
app.use(express.static(path.join(__dirname, "Frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "Frontend", "index.html"));
});

//LA API
const datos = {
  lluvia: [
    { mes: "Enero", valor: 105 },
    { mes: "Febrero", valor: 99 },
    { mes: "Marzo", valor: 101 },
    { mes: "Abril", valor: 85 },
    { mes: "Mayo", valor: 12 },
    { mes: "Junio", valor: 178 },
    { mes: "Julio", valor: 22 },
    { mes: "Agosto", valor: 56 },
    { mes: "Septiembre", valor: 98 },
    { mes: "Octubre", valor: 77 },
    { mes: "Noviembre", valor: 66 },
    { mes: "Diciembre", valor: 69 },
  ],
};

//ENDPOINTS
app.get("/lluvia", (req, res) => res.json(datos.lluvia));

//ARRANCAR SERVIDOR
app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
