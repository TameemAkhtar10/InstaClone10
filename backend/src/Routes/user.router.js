let express = require('express')
let userrouter = express.Router()
let postcontroller = require('../controller/user.controller')
let useridentify = require('../middleware/auth.middleware')

userrouter.post('/follow/:username',useridentify,postcontroller.followusercontroller)
userrouter.post('/unfollow/:username',useridentify,postcontroller.unfollowusercontroller)
userrouter.post('/accept/:username',useridentify,postcontroller.acceptfollowrequestcontroller)
userrouter.post('/reject/:username',useridentify,postcontroller.rejectfollowrequestcontroller)

module.exports = userrouter