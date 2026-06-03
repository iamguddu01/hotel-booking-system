import Url from "url";
import db from "../models/index.js";
import { checkUserAuth, checkUserRole } from "../helper/index.js";

let { Room, Reservation } = db;
export const handleReservationRoutes = async (req, res) => {
  const { method, url } = req;

  const { pathname, query } = Url.parse(url, true);

  const body = req.body;
  
//   get all reservation for a particular user
  if (pathname === "/api/reservations" && method === "GET") {
    const userId = +req.user.userId;
    const reservations = await Reservation.findAll({
        where : {userId},
    });

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: "Fetched all reservations successfully",
        data: reservations,
      }),
    );
  }

// create reservation
  if(pathname === "/api/reservations" && method === "POST"){
    const userId = +req.user.userId;
    let {roomId, hotelId, startDate, endDate} = body
    roomId = +roomId
    const room = await Room.findOne({
        where : {id : roomId, hotelId},
    })

    // fetch room details usign this room id and hotel id and check availablity
    if(!room || !room.isAvailable){
        res.statusCode = 400;
        return res.end(
            JSON.stringify({
                message : "Room is not available"
            })
        )
    }

    // if available create reservation else send error with status as completed
    const checkInDate = new Date(startDate)
    const checkOutDate = new Date(endDate)
    const status = "confirm"
    const totalDays = Math.ceil(checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)
    const totalAmount = totalDays * room.price;
    const reservation = await Reservation.create({
        userId,
        roomId,
        status,     
        checkInDate,
        checkOutDate,
        totalAmount
    })

    // if success change the isAvail to false for that room
    room.isAvailable = false
    room.save()
    res.end(
        JSON.stringify({
            message : "Reservation Done",     
        })
    )
  }

// cancel reservation 
  if(pathname === "/api/cancel-reservations" && method === "POST"){
    const {reservationId} = body;
    const reservation = await Reservation.findOne({
        where : {id : reservationId}
    })
    if(!reservation){
        res.statusCode = 404;
        return res.end(
            JSON.stringify({
                message : "Reservation not found"
            })
        )
    }
    reservation.status = "cancelled"
    await reservation.save();
    const room = await Room.findOne({
        where : {id : reservation.roomId}
    })
    if(room){
        room.isAvailable = true
        await room.save()
    }
    res.statusCode = 200
    res.end(
        JSON.stringify({
            message : "Reservation was created successfully"
        })
    )
  }
}