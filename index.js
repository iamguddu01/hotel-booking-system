import http from "http"
import dotenv from "dotenv"
import { initializeDatabase } from "./src/models/index.js";
import { handleUserRoutes } from "./src/routes/user.route.js";
import { handleHotelRoutes } from "./src/routes/hotel.route.js";
import { handleIncomingBody } from "./src/helper/index.js";
import { handleRoomRoutes } from "./src/routes/room.route.js";
import { handleReservationRoutes } from "./src/routes/reservation.route.js";
dotenv.config();
initializeDatabase();
const server = http.createServer(async (req, res) => {
    res.setHeader("Content-Type", "application/json")
    await handleIncomingBody(req)
    handleUserRoutes(req, res)
    handleHotelRoutes(req, res)
    handleRoomRoutes(req, res)
    handleReservationRoutes(req, res)
})

server.listen(process.env.PORT, ()=>{
    console.log(`Server running on port : ${process.env.PORT}`);
})