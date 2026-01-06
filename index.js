const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path = require("path");
const methodOverride = require('method-override');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.set("view engine", "ejs");
app.set(path.join(__dirname, "views"));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: '',// add your database name here
  password: ''// add your password here
});

// let  createRandomUser = () => {
//   return [
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };

// let q = "INSERT INTO users (id,username,email,password) VALUES ?";

// let data = [];
// for (let i = 0; i < 100; i++) {
//   data.push(createRandomUser());
// }

// try{
//     connection.query(q, [data], (err, results) => {
//     if (err) throw err;
//     console.log(results); 
//   });
// }catch (err){
//     console.log(err);
// }
// connection.end();

app.get("/",(req,res) =>{
  let q = "SELECT count(*) FROM users";
  try{
    connection.query(q, (err, results) => {
    if (err) throw err;
    let count = results[0]["count(*)"];
    console.log(results[0]["count(*)"]);
    res.render("user.ejs", {count}); 
  });
}catch (err){
    console.log(err);
}
// connection.end();
});

app.get("/showusers",(req,res) =>{
  let q = "SELECT * FROM users";
  try{
    connection.query(q, (err, users) => {
    if (err) throw err;
    res.render("showusers.ejs", {users}); 
  });
}catch (err){
    console.log(err);
}
// connection.end();
});

//Edit Route
app.get("/user/:id/edit",(req,res)=>{
  let {id} = req.params;
  let q = `SELECT * FROM users WHERE id ='${id}'`;
  try{
    connection.query(q, (err, users) => {
    if (err) throw err;
    let user = users[0];
    res.render("edit.ejs", {user}); 
  });
}catch (err){
    console.log(err);
}
});

app.get("/user/:id/delete",(req,res)=>{
  let {id} = req.params;
  let q = `DELETE FROM users WHERE id='${id}'`;
  try{
    connection.query(q, (err, results) => {
    if (err) throw err;
    res.redirect("/showusers");
  });
}catch (err){
    console.log(err);
}
});

//Update Route
app.patch("/user/:id", (req,res)=>{
  let {id} = req.params;
  let {username,password} = req.body;
  let q = `SELECT * FROM users WHERE id='${id}'`;
    try{
    connection.query(q, (err, users) => {

    if (err) throw err;
    let user = users[0];

    if(password != user.password){
      res.send("Password Incorrect");
    }else{
      let q2 = `UPDATE users SET username='${username}' WHERE id='${id}'`;
      connection.query(q2, (err, results) => {
        if (err) throw err;
      });
      res.redirect("/showusers");
    }

  });
}catch (err){
    console.log(err);
}
});

app.listen("8080",()=>{
  console.log("server is running");
});



