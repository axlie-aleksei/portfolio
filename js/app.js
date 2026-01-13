let htp = require('http');
// http.createServer(function (req, res) {
//   res.writeHead(200, {'Content-Type': 'text/html'});
//   res.end('Hello World!');
// })

const bcrypt = require('bcrypt');
const express = require('express');
const app = express();
app.listen(3000, () => {
  console.log("Listening on http://127.0.0.1:3000");})
app.get('/index.html', (req, res) => {
  res.sendFile('C:\\Users\\opilane\\WebstormProjects\\portfolio\\index.html');
})
app.use(express.static('C:\\Users\\opilane\\WebstormProjects\\portfolio'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let mysql = require('mysql2');
const {hash} = require("bcrypt");

let con = mysql.createConnection({
  host: "localhost",
  port: 3306,
  user: "root",
  database: "test",
});

 con.connect(function(err) {
   if (err) {
     console.error(err);
   }
   console.log("Connected!");
 });

const hostname = '127.0.0.1';
const port = 3000

app.post('/login', (req, res) => {
  const {email, password} = req.body;

  // if (!email || !password) {
  //   return res.json({message: "koik valjad on kohustuslikud"});
  // }
  const sql = "SELECT * FROM user WHERE email = ?";
  con.execute(sql, [email], async (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Serveri viga" });
    }
    if (results.length === 0) {
      return res.status(401).json({ message: "Kasutaja ei leitud" });
    }
    const user = results[0];

  try {
    const match = await bcrypt.compare(password, user.password);
    if (match) {
      console.log("match", match);
      return res.json({ message: "login edukas" });
    } else {
      console.log("login edukas");
      return res.status(401).json({ message: "Vale parool" });
    }
  } catch (err) {
    console.log("dsadas")
    console.error(err);
    return res.status(500).json({ message: "Serveri viga" });
  }
});
});

app.post('/reg', async (req, res) => {

  const { name, email, pass, phon, pere} = req.body;

  if (!name || !email || !pass || !phon || !pere) {
    return res.json({message: "koik valjad on kohustuslikud"});
  }

  try {
    const hash = await bcrypt.hash(pass, 10);

    const sql = "insert into user(eesnimi, perenimi, email, password, telefon) values (?,?,?,?,?)";
    con.execute(sql, [name, pere, email, hash, phon], err => {
      if (err) {
        if(err.code == "ER_DUP_ENTRY"){
          return res.json({message:"see email on juba kasutusel"});
        }
        return res.json({message:"serveri viga"});
      }
      return res.json({message:"registreerimi onnestus"});
    });
  }catch {
    return res.json({message:"serveri viga"});
  }


})
