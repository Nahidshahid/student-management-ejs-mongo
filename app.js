const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/Student');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://localhost:27017/studentDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.get('/', async (req, res) => {
  const students = await Student.find();
  res.render('index', { students });
});

app.get('/add', (req, res) => {
  res.render('add');
});

app.post('/add', async (req, res) => {
  const { name, email, course } = req.body;
  await Student.create({ name, email, course });
  res.redirect('/');
});

app.post('/delete/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.redirect('/');
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));