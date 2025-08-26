const express = require('express');
const mongoose = require('mongoose');
const userRouter = require('./routes/userRoutes');
const app = express();
const url = "mongodb+srv://Hongha:Hongha1910@cluster0.u3y5qmu.mongodb.net/dbUserManagerPolyDN?retryWrites=true&w=majority&appName=Cluster0";

app.use(express.json());


mongoose.connect(url)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));


app.use('/api/users', userRouter);
app.use(express.static('public'));

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
