import User from '../models/User.js';
//ROUTES
//create user route (POST /users)
// app.post("/api/users",
   export const createUser = async (req,res)=>{
    try {
        console.log(req.body.name);
        const user = await User.create({name: req.body.name, last_name: req.body.last_name, email: req.body.email, carrier: req.body.carrier, expertiseYears: req.body.expertiseYears});
        res.json(user).status(201)
        console.log("User created:", user);
    }catch(e){
        console.error("Error creating user:", e);
        res.status(500).json({error: "Internal server error"});
    }
}
//get all users route (GET /users)
// app.get("/api/users", 
export const getAllUsers = async (req,res)=>{
    try{
        const users = await User.findAll();
        console.log(users)
        res.send(users);
        // res.send(users);
    }catch(e){
        console.error("Error fetching users:", e);
        res.status(500).json({error: "Internal server error"});
    }
};

//get user by id route (GET /users/:id)
// app.get("/api/users/:id",
export const getUserById = async (req,res)=>{
    const {id} = req.params;
    try{
        const user = await User.findByPk(id);
        if(user){
            res.json(user);
        }else{
            res.status(404).json({error: "User not found"});
        }
    }catch(e){
        console.error("Error fetching user:", e);
        res.status(500).json({error: "Internal server error"});
    }
};