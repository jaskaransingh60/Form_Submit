const express = require('express');
const UserModel = require('./models/user.model');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  UserModel.find({})
    .then(users => res.json(users))
    .catch(err => res.status(500).json(err));
});



app.get('/getUser/:id', (req, res) => {
  const id = req.params.id;
  
  UserModel.findById(id)
    .then(user => res.json(user))
    .catch(err => res.status(500).json(err));
});


app.put('/updateUser/:id', (req, res) => {
  const id = req.params.id;

  UserModel.findByIdAndUpdate(
    id,
    {
      name: req.body.name,
      email: req.body.email,
      age: req.body.age
    },
    { new: true } // returns updated document
  )
    .then(user => res.json(user))
    .catch(err => res.status(500).json(err));
});


app.delete('/deleteUser/:id', (req, res) => {
  const id = req.params.id;

  UserModel.findByIdAndDelete(id)
    .then(result => res.json({ message: "User deleted", result }))
    .catch(err => res.status(500).json(err));
});



app.post('/createUser', (req, res) => {
  UserModel.create(req.body)
    .then(user => res.json(user))
    .catch(err => res.status(500).json(err));
});


module.exports = app;
