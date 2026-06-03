import Url from "url";
import db from "../models/index.js";
import { checkUserAuth, checkUserRole } from "../helper/index.js";

let { Room } = db;
export const handleRoomRoutes = async (req, res) => {
  const { method, url } = req;

  const { pathname, query } = Url.parse(url, true);

  const body = req.body;
  //fetch all existing Rooms
  if (pathname === "/api/rooms" && method === "GET") {
    const rooms = await Room.findAll();

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: "Fetched all rooms successfully",
        data: hotels,
      }),
    );
  }

//   Creating Room
  if (pathname === "/api/room" && method === "POST") {
    const {
        hotelId,
        roomNumber,
        price,
        description,
        isAvailable,
    } = body
    await checkUserRole(req, res, "admin")
    if(!hotelId || !roomNumber || !price){
        res.statusCode = 400
        return res.end(
            JSON.stringify({
                message : "Hotel ID, Room NO. and price are required."
            })
        )
    }
    const allowedFields = {
        hotelId : true,
        roomNumber : true,
        price : true,
        isAvailable : true,
        description : true
    }
    let updatedPayload = {...body}
    for (const key in body){
        if(!allowedFields[key]){
            delete updatedPayload[key];
        }
    }
    try {
      const room = await Room.create({
        ...updatedPayload,
      });
      res.statusCode = 201;
      return res.end(
        JSON.stringify({
          message: "Room created successfully",
        }),
      );
    } catch (error) {
      console.error("Error while creating room", error);
      res.statusCode = 500;
      return res.end(
        JSON.stringify({
          message: "Internal server error",
          error: error?.errors?.[0]?.message || "Unknown Error",
        }),
      );
    }
  }

  // Fetch particular room detail by id
  if (pathname === "/api/room" && method === "GET") {
    await checkUserRole(req, res, "admin")
	const roomId = +query.id;
	if(!roomId){
		res.statusCode = 400;
		return res.end(
			JSON.stringify({
				message : "Room Id not found"
			})
		)
	}
    const room = await Room.findOne({where : {id : roomId}});

	if(!room){
		res.statusCode = 404;
		return res.end(
			JSON.stringify({
				message : "Room not found"
			})
		)
	}

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: "Fetched room successfully",
        data: room,
      }),
    );
  }

	// Update room details by id
	if (pathname === "/api/room" && method === "PUT") {
        await checkUserRole(req, res, "admin")
		const roomId = +query.id;
		if(!roomId){
			res.statusCode = 400;
			return res.end(
				JSON.stringify({
					message : "Room Id not found"
				})
			)
		}
    	const room = await Room.findOne({where : {id : roomId}});

		if(!room){
			res.statusCode = 404;
			return res.end(
				JSON.stringify({
					message : "Room not found"
				})
			)
		}

		const allowedFields = {
            hotelId : true,
            roomNumber : true,
            price : true,
            isAvailable : true,
            description : true
        }
		let updatedPayload = {}
		for(const key in body){
			if(allowedKeys[key]){
				updatedPayload[key] = body[key];
			}
		}
		try {
			await room.update({
				...updatedPayload,
			})
			res.statusCode = 200;
			return res.end(
				JSON.stringify({
					message : "Room updated successfully",
				})
			)
		} catch (error) {
			console.log("Something went wrong", error);
			res.statusCode = 400;
			return res.end(
				JSON.stringify({
					message : "Internal server error",
					error : error?.errors?.[0]?.message || "unknown error"
				})
			)
		}
	}

    // Delete room by id
    if (pathname === "/api/room" && method === "DELETE") {
        await checkUserRole(req, res, "admin")
		const roomId = +query.id;
		if(!roomId){
			res.statusCode = 400;
			return res.end(
				JSON.stringify({
					message : "Room Id not found"
				})
			)
		}
    	const room = await Room.findOne({where : {id : roomId}});

		if(!room){
			res.statusCode = 404;
			return res.end(
				JSON.stringify({
					message : "Room not found"
				})
			)
		}
		try {
			await room.destroy({
				where : {
                    id : roomId
                }
			})
			res.statusCode = 200;
			return res.end(
				JSON.stringify({
					message : "Room deleted successfully",
				})
			)
		} catch (error) {
			console.log("Some went wrong", error);
			res.statusCode = 400;
			return res.end(
				JSON.stringify({
					message : "Internal server error",
					error : error?.errors?.[0]?.message || "unknown error"
				})
			)
		}
	}
}