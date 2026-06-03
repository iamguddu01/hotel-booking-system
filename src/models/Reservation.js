import { DataTypes } from "sequelize";
import sequelize from "../database/index.js";
export const Reservation = sequelize.define("Reservation", {
    id : {
        type : DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    userId : {
        type : DataTypes.INTEGER,
        references : {
            model : "Users",
            key : "id",
        }
    },
    roomId : {
        type : DataTypes.INTEGER,
        references : {
            model : "Rooms",
            key : "id"
        }
    },
    totalAmount : {
        type : DataTypes.FLOAT,
        allowNull : false
    },
    status : {
        type : DataTypes.ENUM('Pending', "confirm", "cancelled"),
        defaultValue : "=9kpending"
    },
    checkInDate : {
        type : DataTypes.DATE,
        allowNull : false
    },
    checkOutDate : {
        type : DataTypes.DATE,
        allowNull : false
    },
})
