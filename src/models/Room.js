import { DataTypes } from "sequelize";
import sequelize from "../database/index.js";
export const Room = sequelize.define("Room", {
    id : {
        type : DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    hotelId : {
        type : DataTypes.INTEGER,
        references : {
            model : "Hotels",
            key : "id"
        }
    },
    roomNumber : {
        type : DataTypes.INTEGER,
        allowNull : false,
    },
    price : {
        type : DataTypes.INTEGER,
        allowNull : false
    },
    isAvailable : {
        type : DataTypes.BOOLEAN,
        defaultValue : true
    },
    description : {
        type : DataTypes.STRING,
        allowNull : false
    },
},
{
    indexes : [
        {
            unique : true,
            fields : ["hotelId","roomNumber"]
        }
    ]
}

)
