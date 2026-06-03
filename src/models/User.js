import { DataTypes } from "sequelize";
import sequelize from "../database/index.js";
export const User = sequelize.define("User", {
    id : {
        type : DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false,
    },
    email : {
        type : DataTypes.STRING,
        allowNull : false,
        unique : true,
    },
    password : {
        type : DataTypes.STRING,
        allowNull : false
    },
    roles : {
        type : DataTypes.ENUM("admin", "user"),
        defaultValue : "user"
    }
})
