const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "authen"

})

app.post('/login', (req, res) => {
    const sql = "SELECT * FROM signup WHERE `email` = ? AND `password` = ?";
    // const values = [
    //     req.body.email,
    //     req.body.password
    // ]
    db.query(sql, [req.body.email,req.body.password], (err, data) => {
        if(err) {return res.json('error');}
        if(data.length > 0 ){
            return res.json("Success");
        }else{
            return res.json("failed");
        }
    })
})
app.post('/signup', (req, res) => {
    const sql = "INSERT INTO signup (`firstName`,`lastName`,`email`,`password`) VALUES (?)";
    const values = [
        req.body.firstName,
        req.body.lastName,
        req.body.email,
        req.body.password
    ]
    db.query(sql, [values], (err, data) => {
        if(err){ 
            return res.json("Error");
        }
        return res.json(data);
    })
})


app.listen(8081 , () => {
    console.log('listening...');
})