import  DataTypes from "sequelize";
import sequelize from "../db.js";

const User = sequelize.define(
  "users",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    last_name : {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    carrier: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    expertiseYears: {
      type: DataTypes.INTEGER,
      allowNuill: false,
    },
  },
  {
    timestamps: true,
  }
);

export default User;
