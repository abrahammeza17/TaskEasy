
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Conectar con MongoDB
connectDB();

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    message: "API TaskEasy funcionando"
  });
});

// Rutas CRUD
app.use("/api/tasks", require("./routes/taskRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});
