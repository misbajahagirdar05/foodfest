const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

// Define Contact schema
const contactSchema = new mongoose.Schema({
  name: String,
  number: String,
  age: String,
  email: String,
  gender: String
});

const Contact = mongoose.model('Contact', contactSchema);

const app = express();
const port = 3000;

// Connect to MongoDB Atlas
const mongoURI = 'mongodb+srv://misbajahagirdar05:Misba%40123@cluster0.pgiws6g.mongodb.net/foodapp?retryWrites=true&w=majority';
mongoose.connect(mongoURI, {
  serverSelectionTimeoutMS: 10000
})
  .then(() => {
    console.log('Connected to MongoDB Atlas');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// app.use(express.static(path.join(__dirname, 'views')));

app.use(express.static('.'))
// app.use(express.static("public"));
app.use(express.urlencoded())

// app.set('view engine','html')
// app.set('views',path.join(__dirname,"views"))


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/home", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});



app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "about.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "contact.html"));
});

app.post("/backend.php", (req, res) => {
  const { name, number, age } = req.body;
  // Note: email and gender not properly named in form
  const newContact = new Contact({ name, number, age });
  newContact.save()
    .then(() => res.send('Contact saved successfully'))
    .catch(err => res.status(500).send('Error saving contact'));
});

app.get("/details", (req, res) => {
  res.sendFile(path.join(__dirname, "details.html"));
});

app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "signup.html"));
});

app.get("/signup", (req, res) => {
  res.redirect("/signup");
});

app.listen(port, () => {
  console.log(`server running at http://localhost:${port}/`);
});
