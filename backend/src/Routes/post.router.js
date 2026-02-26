let express = require('express')
let multer = require('multer')
let postrouter = express.Router()
let postcontroller = require('../controller/post.controller')
let useridentify = require ('../middleware/auth.middleware')



let upload = multer({storage:multer.memoryStorage()})
postrouter.post('/',useridentify,upload.single('image'),postcontroller.createpostcontroller)
postrouter.get('/',useridentify,postcontroller.getpostcontroll)
postrouter.get('/details/:postid',useridentify,postcontroller.getpostdetailscontroller)
postrouter.post('/like/:postid',useridentify,postcontroller.likepostcontroller)
postrouter.post('/unlike/:postid',useridentify,postcontroller.unlikepostcontroller)
postrouter.get('/feeds',useridentify,postcontroller.getfeedcontroller)
module.exports = postrouter