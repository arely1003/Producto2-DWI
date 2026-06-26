const express = require("express");
const soap = require("soap");

const app = express();

const wsdl = "https://www.dataaccess.com/webservicesserver/NumberConversion.wso?WSDL";

app.get("/clisoap1", async (req, res) => {

    const numero = req.query.n;

    if (!numero) {
        return res.send("Debe proporcionar el parámetro n");
    }

    try {

        const client = await soap.createClientAsync(wsdl);

        const [resultado] = await client.NumberToWordsAsync({
            ubiNum: numero
        });

        res.send(resultado.NumberToWordsResult);

    } catch (error) {

        res.send(error.message);

    }

});

app.listen(3000, () => {

    console.log("Servidor iniciado");
    console.log("http://localhost:3000/clisoap1?n=2005");

});