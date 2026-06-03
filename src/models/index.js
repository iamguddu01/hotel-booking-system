import sequelize from "../database/index.js";
import { User } from "./User.js";
import { Hotel } from "./Hotel.js"
import { Room } from "./Room.js";
import { Reservation } from "./Reservation.js";

// User - Reservation 
User.hasMany(Reservation, {foreignKey : "userId", onDelete : "CASCADE"});
Reservation.belongsTo(User, {foreignKey : "userId"});

// hotel - room
Hotel.hasMany(Room,{foreignKey : "hotelId", onDelete : "CASCADE"});
Room.belongsTo(Hotel, {foreignKey : "hotelId"})

// room - reservation 
Room.hasMany(Reservation, {foreignKey : "roomId", onDelete : "CASCADE"});
Reservation.belongsTo(Room, {foreignKey : "roomId"})


let db = {
    User,
    Hotel,
    Room,
    Reservation,
};

export const initializeDatabase = async () => {
    try{
        await sequelize.authenticate();
        console.log("Connection Done");
        await sequelize.sync({alter : true})
        console.log("All models are synchronized successfully");
    }catch(error){
        console.log("Unable to connect", error);
    }
}

export default db;