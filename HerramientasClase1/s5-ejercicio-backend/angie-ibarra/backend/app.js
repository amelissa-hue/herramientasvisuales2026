const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
app.use(bodyParser.json());


const usr={
    name : 'Maria',
    age: '33',
    email: 'maria@gmail.com',
}

app.use(cors()); 


app.get('/user', (req, res) => {
    res.json(usr);
});


app.listen(3000,()=>{console.log('Hola');});




 




