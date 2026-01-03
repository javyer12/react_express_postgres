
const express = require('express')
const app = express()
const port = 3000
const bodyParser = require('body-parser');
// Simulated database
const db = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Alice Johnson'},
  ];
// Middleware
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

//mildware to validate tokens
function validateToken(req,res,next){
  const token = req.headers["token"];
  if (token === '12345') next();
  else {
    res.status(401).json({ error: 'Invalid token to access to this route' });
  }
}
//mildware to handle errors
app.use((err,req,res,next)=>{
  console.log(err.stack);
  res.status(500).send('Something broke!'); 

})
//mildware to register hour and route of each request
// app.use((req,res,next)=>{
//   const now = new Date();
//   let newName = req.params= "pedro"
//   console.log(`[${now.toISOString()}] ${req.method} ${req.url}`);
//   next(newName);
// })
//root route
app.get('/', (req, res) => {
  res.send('Hello World!')
})
//Examples of routes
app.get('/category', (req,res)=>{ res.send('Category Page')})
app.get('/photo', (req,res)=>{ res.send('Photos Page')})
app.get('/video', (req,res)=>{ res.send('Videos Page')})

//Get all users
app.get('/api/users',validateToken, (req,res)=>{
  res.send(db);
})
//Get user by ID
app.get('/api/user/:id',(req,res)=>{
  const {id} = req.params;
  const user = { id: id, name: `User ${id}` };
  res.send(user);
})
//Query to search users by name
app.get('/api/search', (req,res)=>{
  const {name} = req.query;
  const results = db.filter(user => user.name.toLowerCase().includes(name.toLowerCase()));
  res.send(results);
  console.log(name)
})
//Post to create a new user
app.post('/api/user',(req,res)=>{
  const {name, email,age} = req.body;
  let newUser = { name, email, age };
  newUser.id = Date.now();
   // Simple ID generation
   if (!name || !email || !age){
    return res.status(400).json({ error: 'Name, email, and age are required' });
   }
  res.status(201).json({
    mgs: "Usuario creaado",
    user: newUser,
  });
  db.push(newUser);
})

// CRUD
//GET all users
app.use('/api/v1/users', validateToken, (req,res)=>{
  res.json(db);
})
//POST create user
app.post('/api/v1/user', (req,res)=>{
  const {name} = req.body;
  const newUser = { id: Date.now(), name };
  db.push(newUser);
  res.status(201).json(newUser);
})
//PUT update user
app.put('/api/v1/user/:id', (req,res)=>{
  const {id}= req.params;
  const user = db.find(u => u.id == id);
  if (user){
    user.name = req.body.name || user.name;
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
})
//DELETE user
app.delete('/api/v1/user/:id',(req,res)=>{
  const {id}= req.params;
  const userId = db.findIndex(u => u.id == id);
  if (userId !== -1){
    db.splice(userId,1);
    res.json({ mgs: 'User deleted' });
  }else{
    res.status(404).json({ error: 'User not found' });
  }
})
//Start server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

module.exports = app