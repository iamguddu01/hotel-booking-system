import Url from "url";
import db from "../models/index.js";
import { checkUserAuth, checkUserRole, handleIncomingBody } from "../helper/index.js";

let { Hotel } = db;
export const handleHotelRoutes = async (req, res) => {
  const { method, url } = req;

  const { pathname, query } = Url.parse(url, true);

  const body = req.body;
  //fetch all existing hotels
  if (pathname === "/api/hotels" && method === "GET") {
    const hotels = await Hotel.findAll();

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: "Fetched all hotels successfully",
        data: hotels,
      }),
    );
  }

//   Creating Hotel
  if (pathname === "/api/hotels" && method === "POST") {
    await checkUserRole(req, res, "admin")
    if(!name || !address || !city){
        res.statusCode = 400
        return res.end(
            JSON.stringify({
                message : "Name, address and city are required."
            })
        )
    }
    const allowedFields = {
        name : true,
        address : true, 
        city : true, 
        phoneNumber : true ,
        description : true ,
        rating : true ,
        email : true,
    };
    let updatedPayload = {...body}
    for (const key in body){
        if(!allowedFields[key]){
            delete updatedPayload[key];
        }
    }
    try {
      const hotel = await Hotel.create({
        ...updatedPayload,
      });
      res.statusCode = 201;
      return res.end(
        JSON.stringify({
          message: "Hotel created successfully",
        }),
      );
    } catch (error) {
      console.error("Error while creating hotel", error);
      res.statusCode = 500;
      return res.end(
        JSON.stringify({
          message: "Internal server error",
          error: error?.errors?.[0]?.message || "Unknown Error",
        }),
      );
    }
  }

  // Fetch particular hotel detail by id
  if (pathname === "/api/hotel" && method === "GET") {
    await checkUserRole(req, res, "admin")
	const hotelId = +query.id;
	if(!hotelId){
		res.statusCode = 400;
		return res.end(
			JSON.stringify({
				message : "Hotel Id not found"
			})
		)
	}
    const hotel = await Hotel.findOne({where : {id : hotelId}});

	if(!hotel){
		res.statusCode = 404;
		return res.end(
			JSON.stringify({
				message : "Hotel not found"
			})
		)
	}

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: "Fetched hotel successfully",
        data: hotel,
      }),
    );
  }

	// Update hotel details by id
	if (pathname === "/api/hotel" && method === "PUT") {
        await checkUserRole(req, res, "admin")
		const hotelId = +query.id;
		if(!hotelId){
			res.statusCode = 400;
			return res.end(
				JSON.stringify({
					message : "Hotel Id not found"
				})
			)
		}
    	const hotel = await Hotel.findOne({where : {id : hotelId}});

		if(!hotel){
			res.statusCode = 404;
			return res.end(
				JSON.stringify({
					message : "hotel not found"
				})
			)
		}

		const allowedKeys = {
            name : true,
            address : true, 
            city : true, 
            phoneNumber : true, 
            description : true, 
            rating : true, 
            email : true,
		}
		let updatedPayload = {}
		for(const key in body){
			if(allowedKeys[key]){
				updatedPayload[key] = body[key];
			}
		}
		try {
			await hotel.update({
				...updatedPayload,
			})
			res.statusCode = 200;
			return res.end(
				JSON.stringify({
					message : "Hotel updated successfully",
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

    // Delete hotel by id
    if (pathname === "/api/hotel" && method === "DELETE") {
        await checkUserRole(req, res, "admin")
		const hotelId = +query.id;
		if(!hotelId){
			res.statusCode = 400;
			return res.end(
				JSON.stringify({
					message : "Hotel Id not found"
				})
			)
		}
    	const hotel = await Hotel.findOne({where : {id : hotelId}});

		if(!hotel){
			res.statusCode = 404;
			return res.end(
				JSON.stringify({
					message : "hotel not found"
				})
			)
		}
		try {
			await hotel.destroy({
				where : {
                    id : hotelId
                }
			})
			res.statusCode = 200;
			return res.end(
				JSON.stringify({
					message : "Hotel deleted successfully",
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