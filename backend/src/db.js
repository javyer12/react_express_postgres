import Sequelize from  'sequelize';

const sequilize = new Sequelize("userdb", "franciscomurillo", "fran m", {
    host: "localhost",
    dialect: "postgres",
    logging: false,
})

try{
    sequilize.authenticate();
    console.log('Connection has been established successfully.');
}catch(err){
    console.error('Unable to connect to the database:', err);
}

export default sequilize;