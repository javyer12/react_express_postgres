// const http = require('http');
// const fs = require('fs');
// const os = require('os');

// http.createServer((req,res)=>{
//     const logMessage = `[${new Date().toISOString()}] ${req.method} ${req.url}n\}`
//     fs.appendFile('server.log', logMessage, (err)=>{
//         if(err) console.error('Failed to write to log file:', err);
//     });
//     res.writeHead(200, {'Content-Type': 'text/plain'});
//     res.end('Request logged\n');
// }).listen(8080);
// console.log(os.networkInterfaces())
// console.log('Server running at http://localhost:8080/');


import express from 'express';
import sequelize from './db.js';
import userRoutes from './routes/userRoute.js';
import  cors from 'cors';
// const User = require('./models/User');
const app = express();
app.use(cors());
app.use(express.json());

//probrar la conexion a la base de datos
sequelize.authenticate().then(()=>{
    console.log('Connection has been established successfully.');
}).catch(()=>{
    console.error('Unable to connect to the database:');
})

sequelize.sync({force:false})
.then(()=>console.log("Modelos synchronized with the database"))
.then((err)=> console.error("Error synchronizing models with the database",err));

app.use('/api/users', userRoutes);
app.get('/', (req,res)=>{ 
    res.send("Starting Postgres with Express");
})


 app.listen(8000, () => {
    console.log('Server is running on port 3000'); 
});