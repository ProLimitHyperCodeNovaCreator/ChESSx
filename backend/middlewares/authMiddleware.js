const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next)=>{
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message: "Authorization Denied"});
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = decoded;
        console.log("User details verify token", req.user);
        next();
    }catch(err){
        return res.status(500).json({message: "Internal server error"});
    }
}

module.exports = verifyToken;