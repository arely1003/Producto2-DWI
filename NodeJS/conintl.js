const express = require("express");
const writtenNumber = require("written-number");

const app = express();

app.get("/conintl", (req, res) => {

    const numero = parseInt(req.query.n);

    if (isNaN(numero)) {
        return res.send("Debe proporcionar un número válido.");
    }

    try {

        const texto = writtenNumber(numero, { lang: "es" });

        res.send(texto);

    } catch (error) {

        res.send(error.message);

    }

});

app.listen(3002, () => {

    console.log("Servidor iniciado");
    console.log("http://localhost:3000/conintl?n=2005");

});