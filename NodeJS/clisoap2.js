const express = require("express");
const soap = require("soap");
const { translate } = require("@vitalets/google-translate-api");

const app = express();

const wsdl = "https://www.dataaccess.com/webservicesserver/NumberConversion.wso?WSDL";

app.get("/clisoap2", async (req, res) => {

    const numero = req.query.n;

    if (!numero) {
        return res.send("Debe proporcionar el parámetro n");
    }

    try {

        const client = await soap.createClientAsync(wsdl);

        const [resultado] = await client.NumberToWordsAsync({
            ubiNum: numero
        });

        const ingles = resultado.NumberToWordsResult;

        const traduccion = await translate(ingles, {
            from: "en",
            to: "es"
        });

        res.send(traduccion.text);

    } catch (error) {

        res.send(error.message);

    }

});

app.listen(3001, () => {

    console.log("Servidor iniciado");
    console.log("http://localhost:3000/clisoap2?n=2005");

});