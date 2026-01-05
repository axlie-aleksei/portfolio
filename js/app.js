let http = require('http');
// http.createServer(function (req, res) {
//   res.writeHead(200, {'Content-Type': 'text/html'});
//   res.end('Hello World!');
// })

const express = require('express');
const app = express();
const server = http.createServer(app);
app.get('/index.html', (req, res) => {
  res.sendFile('C:\\Users\\opilane\\WebstormProjects\\portfolio\\index.html');
})
app.use(express.static('C:\\Users\\opilane\\WebstormProjects\\portfolio'));


let mysql = require('mysql');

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

server.listen(port, hostname,() =>{
  console.log("Listening on " + hostname + ":" + port);
});

app.post('register', async (req, res) => {

})
