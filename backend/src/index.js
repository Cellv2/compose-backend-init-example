const express = require("express");
const app = express();
const port = 3000;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

app.get("/", async (req, res) => {
    res.send("Hello World!");
});

app.get("/health", async (req, res) => {
    await delay(7000);
    res.status(200).send("Healthy");
});

app.post("/do-the-things", (req, res) => {
    const { headers } = req;
    const { authorization } = headers;
    if (!authorization || authorization !== "super-secret-key") {
        res.sendStatus(401);
        return;
    }

    res.sendStatus(204);
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
