const express = require('express')

const app = express()

const PORT = 8080


app.get('/', (req, res) => {
  res.status(404).json({ message: 'All users' });
});


app.post('/', (req, res) => {
  const newUser = req.body;
  res.status(201).json({ message: 'User created', user: newUser });
});


app.put('/users/:id', (req, res) => {
  const id = req.params.id;
  const updatedUser = req.body;
  res.status(200).json({ message: `User ${id} updated`, data: updatedUser });
});


app.patch('/users/:id', (req, res) => {
  res.status(200).json({ message: 'User partially updated' });
});


app.delete('/users/:id', (req, res) => {
  const id = req.params.id;
  res.status(200).json({ message: `User ${id} deleted` });
});



app.listen(PORT, () => { console.log(`server - http://localhost:${PORT}`) })