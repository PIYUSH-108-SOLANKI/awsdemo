// const mysql =require ('mysql2');

// const connection = mysql.createConnection({
//   host: '15.207.223.181',
//   user: 'appuser',
//   password: 'Password@123',
//   database: 'student_db'
// });

// connection.connect((err) => {
//   if (err) {
//     console.error('Error connecting to the database:', err);
//     return;
//   }
//   console.log('Connected to the MySQL database.');
// });

// connection.connect((err)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log("connected successfully");
// });

// connection.query("SELECT * FROM students",(err,result)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log(result);
// });

// connection.query("UPDATE students set age=25 WHERE name = 'rahul'; ",(err,result)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log(result);
// });

// connection.query("SELECT * FROM students",(err,result)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log(result);
// });

const express = require("express");
const app = express();


app.get("/" , (req, res) => {
    res.send("Hello World");
    });

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
