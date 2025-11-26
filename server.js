const express = require("express")
const app = express();
const cors = require("cors");
app.use(cors());

app.get('/isWorking',(req,res) => {
    res.send("Yes, It's working : )");
});


app.get('/add',(req,res) =>{
    const num1 = parseInt(req.query.a);
    const num2 = parseInt(req.query.b);
    const result = num1 + num2;
    res.send(result);
});


app.get('/substract',(req,res) =>{
    const num1 = parseInt(req.query.a);
    const num2 = parseInt(req.query.b);
    const result = num1 - num2;
    res.send(result);
});


app.get('/multiply',(req,res) =>{
    const num1 = parseInt(req.query.a);
    const num2 = parseInt(req.query.b);
    const result = num1 * num2;
    res.send(result);
});


app.get('/divide',(req,res) =>{
    const num1 = parseInt(req.query.a);
    const num2 = parseInt(req.query.b);
    const result = num1 / num2;
    res.send(result);
});



app.listen(3000);


