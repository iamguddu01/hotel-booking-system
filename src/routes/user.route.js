import Url from "url";
import db from "../models/index.js";
import { handleIncomingBody } from "../helper/index.js";

let { User } = db;

export const handleUserRoutes = async (req, res) => {
  const { method, url } = req;

  const { pathname, query } = Url.parse(url, true);

  const body = req.body;
  //fetch all existing users
  if (pathname === "/api/users" && method === "GET") {
    const users = await User.findAll();

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: "Fetched all users successfully",
        data: users,
      }),
    );
  }
  // Create a user
  if (pathname === "/api/users" && method === "POST") {
    const { name, email, password, roles = "user" } = body;
    if (!name || !email || !password) {
      res.statusCode = 400;
      return res.end(
        JSON.stringify({
          message: "Name, email and password are required",
        }),
      );
    }
    try {
      const user = await User.create({
        name,
        email,
        password,
        roles,
      });
      res.statusCode = 201;
      return res.end(
        JSON.stringify({
          message: "User created successfully",
        }),
      );
    } catch (error) {
      console.error("Error while creating user", error);
      res.statusCode = 500;
      return res.end(
        JSON.stringify({
          message: "Internal server error",
          error: error?.errors?.[0]?.message || "Unknown Error",
        }),
      );
    }
  }

  // Fetch particular user detail by id
  if (pathname === "/api/user" && method === "GET") {
	const userId = +query.id;
	if(!userId){
		res.statusCode = 400;
		return res.end(
			JSON.stringify({
				message : "User Id not found"
			})
		)
	}
    const user = await User.findOne({where : {id : userId}});

	if(!user){
		res.statusCode = 404;
		return res.end(
			JSON.stringify({
				message : "user not found"
			})
		)
	}

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: "Fetched user successfully",
        data: user,
      }),
    );
  }

	// Update user details by id
	if (pathname === "/api/user" && method === "PUT") {
		const userId = +query.id;
		if(!userId){
			res.statusCode = 400;
			return res.end(
				JSON.stringify({
					message : "User Id not found"
				})
			)
		}
    	const user = await User.findOne({where : {id : userId}});

		if(!user){
			res.statusCode = 404;
			return res.end(
				JSON.stringify({
					message : "user not found"
				})
			)
		}

		const allowedKeys = {
			name : true,
			email : true,
			password : true,
			roles : true,
		}
		let updatedPayload = {}
		for(const key in body){
			if(allowedKeys[key]){
				updatedPayload[key] = body[key];
			}
		}
		try {
			await user.update({
				...updatedPayload,
			})
			res.statusCode = 200;
			return res.end(
				JSON.stringify({
					message : "User updated successfully",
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

	// login API
	if(pathname === "/api/user/login" && method === "POST"){
		const {email, password} = body
		if(!email || !password){
			res.statusCode = 400
			return res.end(
				JSON.stringify({
					message : "Email and password required "
				})
			)
		}

		const user = await User.findOne({where:{email, password}})
		if(!user){
			res.statusCode = 401
			return res.end(
				JSON.stringify({
					message : "Invalid email or password"
				})
			)
		}

		res.statusCode = 200
		const expiresAt = Date.now()+4*24*60*60*1000;
		return res.end(
			JSON.stringify({
				message : "Login successfully",
				data : user,
				token : `${user.id}-${user.roles}-${expiresAt}`
			})
		)
	}
};
