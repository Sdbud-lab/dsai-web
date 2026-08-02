const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

// Udostępnia pliki z głównego katalogu, np. styles.css
app.use(express.static(__dirname));

// Plik app.js u Ciebie zawiera stronę HTML
app.get("*", (req, res) => {
res.sendFile(path.join(__dirname, "app.js"));
});

app.listen(PORT, "0.0.0.0", () => {
console.log(`DSAI działa na porcie ${PORT}`);
});
