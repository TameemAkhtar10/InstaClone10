let jwt = require ('jsonwebtoken')

async function useridentify(req,res,next) {
    let jwt = require('jsonwebtoken')


let token = req.cookies.token
if (!token){
    return res.status (401).json ({
        message : " user not found"
    })
}
let decoded ;
try {
    decoded = jwt.verify(token,process.env.jwt_Secret)
}
catch (err){
        return res.status (402).
        json({
            message :"user not found"
        })
}

req.user = decoded
next()
}
module.exports  = useridentify