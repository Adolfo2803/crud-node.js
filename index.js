const express = require('express');
require('dotenv').config();

const app = express();

app.get('/', (req, res)=>{
res.send('Nuevo servidor desde express!!! ')
})

const PORT = process.env.PORT || 3001;

app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}`);
    
})