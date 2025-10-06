const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json()); 

app.get("/", (req, res) => {
  res.send("Tervetuloa Kissa-API:in 😺");
});

// kaikki kissat
app.get("/cats", (req, res) => {
  const cats = JSON.parse(fs.readFileSync("cats.json"));
  res.json(cats);
});

// Yksi kissa
app.get("/cats/:id", (req, res) => {
  const cats = JSON.parse(fs.readFileSync("cats.json"));
  const cat = cats.find(c => c.id === parseInt(req.params.id));

  if (!cat) {
    return res.status(404).json({ message: "Kissaa ei löytynyt" });
  }


  res.json(cat);
});

// Lisää kissa
app.post("/cats", (req, res) => {
  const cats = JSON.parse(fs.readFileSync("cats.json"));
  const newCat = req.body;

  newCat.id = cats.length > 0 ? cats[cats.length - 1].id + 1 : 1;
  cats.push(newCat);

  fs.writeFileSync("cats.json", JSON.stringify(cats, null, 2));

  res.status(201).json(newCat);
});

// Päivitä kissa
app.put("/cats/:id", (req, res) => {
  const cats = JSON.parse(fs.readFileSync("cats.json"));
  const id = parseInt(req.params.id);
  const index = cats.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Kissaa ei löytynyt" });
  }

  cats[index] = { ...cats[index], ...req.body }; // päivitä vain annetut kentät
  fs.writeFileSync("cats.json", JSON.stringify(cats, null, 2));

  res.json(cats[index]);
});

// Poista kissa
app.delete("/cats/:id", (req, res) => {
  const cats = JSON.parse(fs.readFileSync("cats.json"));
  const id = parseInt(req.params.id);
  const newCats = cats.filter(c => c.id !== id);

  if (cats.length === newCats.length) {
    return res.status(404).json({ message: "Kissaa ei löytynyt" });
  }

  fs.writeFileSync("cats.json", JSON.stringify(newCats, null, 2));
  res.json({ message: "Kissa poistettu" });
});

// Rotu filtterointi
app.get("/cats/breed/:breed", (req, res) => {
  const cats = JSON.parse(fs.readFileSync("cats.json"));
  const breed = req.params.breed.toLowerCase();

  const filtered = cats.filter(c => c.breed.toLowerCase() === breed);

  if (filtered.length === 0) {
    return res.status(404).json({ message: "Kissaa ei löytynyt" });
  }

  res.json(filtered);
});


app.listen(PORT, () => {
  console.log(`Palvelin käynnissä portissa ${PORT}`);
});