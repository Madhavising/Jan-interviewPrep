const jwt = require("jsonwebtoken")
const JWT_SECRET = "VerifPlay";

const authenticateToken = (req, res, next) => {
    let token = req.headers['authorization'].split(" ")[1];
  console.log(token)
    try {
        let decoded =jwt.verify(token, JWT_SECRET);
        console.log(decoded)
        if(decoded){
            next()
        }
    } catch (error) {
    return res.status(500).send({ status: false, message: "Something went wrong." });
    }
  };

  module.exports = authenticateToken