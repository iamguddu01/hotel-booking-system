export const handleIncomingBody = async (req) => {
    return new Promise((resolve, reject) => {
        if(req.method === "GET" || req.method === "DELETE"){
            return resolve({})
        }
        let body = "";
        req.on("data", (chunk)=>{
            body += chunk.toString();
        })
        req.on("end", ()=>{
            try{
                if(!body){
                    body = "{}"
                }
                req.body = JSON.parse(body)
                resolve(JSON.parse(body));
            }catch(error){
                reject(error)
            }
        })
    })
}

export const checkUserAuth = async(req, res) =>{
    const {url} = req;
    if(!url.startsWith("/api/hotel") && !url.startsWith("/api/hotels")){
        return
    }
    const token = req.headers["authorization"];
    if(!token){
        res.statusCode = 401;
        res.end(
            JSON.stringify({
                message : "Unauthorized : No token provided"
            })
        )
        return
    }
    const authToken = token.split("-")
    const userId = +authToken[0]
    const userRole = authToken[1]
    const tokenExpiry = +authToken[2]
    if(tokenExpiry < Date.now()){
        res.statusCode = 401
        res.end(
            JSON.stringify({
                message : "Unauthorized : Token Expired"
            })
        )
        return
    }

    const userDetails = {
        userId,
        userRole,
        expiresAt : tokenExpiry
    }

    req.user = userDetails;
    return;
}

    export const checkUserRole = async(req, res, role = "admin")=>{
        const userRole = req.user.userRole;
        if(userRole !== role){
            res.statusCode = 403
            res.end(
                JSON.stringify({
                    message : `Forbidden : ${role} only`
                })
            )
            return false
        }
        return true
    }