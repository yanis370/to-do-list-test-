const express = require('express');
const path = require('path');
const app = express();
const tasksRouter = require('./src/routes');


app.use(express.json());
app.use('/api', tasksRouter); 
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.listen(3000, () => {

  console.log('Serveur lance sur http://localhost:3000');   
});   