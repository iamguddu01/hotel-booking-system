import { DataTypes } from "sequelize";
import sequelize from "../database/index.js";
export const Hotel = sequelize.define("Hotel", {
    id : {
        type : DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false,
    },
    address : {
        type : DataTypes.STRING,
        allowNull : false,
    },
    city : {
        type : DataTypes.STRING,
        allowNull : false
    },
    phoneNumber : {
        type : DataTypes.STRING,
        allowNull : false
    },
    description : {
        type : DataTypes.STRING,
        allowNull : true
    },
    rating : {
        type : DataTypes.FLOAT,
        defaultValue : 0
    },
    email : {
        type : DataTypes.STRING,
        allowNull : true,
    },
})
