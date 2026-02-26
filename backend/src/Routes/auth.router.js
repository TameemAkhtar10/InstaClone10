let express = require('express')
let controller = require ('../controller/auth.controller')
let useridentify = require ('../middleware/auth.middleware')

let authrouter = express.Router()

authrouter.post('/register',controller.registercontroller )
authrouter.post('/login',controller.logincontroller)
authrouter.get('/get-me',useridentify,controller.getmecontroller)
module.exports = authrouter