console.log("Servidor iniciado");
const express = require("express");
console.log("APP.JS CARREGADO");

const orderRoutes = require("./src/routes/orderRoutes");

const app = express();

app.use(express.json());

app.get("/teste", (req, res) => {
  res.send("rota funcionando");
});

app.use("/order", orderRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});