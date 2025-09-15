import 'dotenv/config';
const express = require('express');
const cors = require('cors');


const refeicoesRoutes = require("./routes/refeicoes");
//const combosRoutes = require("./routes/combos");
//const ingredientesRoutes = require("./routes/ingredientes");
//const pedidosRoutes = require("./routes/pedidos");

const app = express();
app.use(cors());
app.use(express.json());


app.use("/refeicoes", refeicoesRoutes);
//app.use("/combos", combosRoutes);
//app.use("/ingredientes", ingredientesRoutes);
//app.use("/pedidos", pedidosRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
})