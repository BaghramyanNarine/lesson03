const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("текст Express работает");
});

app.get("/about", (req, res) => {
    res.status(200).json({
        name: 'Баграмян Нарине',
        group: 'БПИ-24-РП-2', 
        course: 'Backend'
    });
});

app.get("/api/hello/:name", (req, res) => {
    const { name } = req.params;
    res.status(200).json({
        message: `Привет, ${name}!`
    });
});

app.get("/api/sum", (req, res) => {
    const { a, b } = req.query;
    
    if (!a || !b || a.trim() === "" || b.trim() === "") {
        return res.status(400).json({ error: 'Параметры a и b должны быть числами' });
    }

    const numA = Number(a);
    const numB = Number(b);
    if (Number.isNaN(numA) || Number.isNaN(numB)) {
        return res.status(400).json({ error: 'Параметры a и b должны быть числами' });
    }

    res.status(200).json({ sum: numA + numB });
});



app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
