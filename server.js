const express = require("express");
const plantsRoutes = require("./routes/plants");
const categoriesRoutes = require("./routes/categories");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Bienvenue sur l'API des plantes !");
});

app.use("/plants", plantsRoutes);
app.use("/categories", categoriesRoutes);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});