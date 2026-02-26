let mongoose = require('mongoose')
let userSchema = new mongoose.Schema({
    username : {
        type:String,
        unique:[true,'username is already exist'],
        required:[true,'the username is required']
    },
    email:{
        type:String,
        unique:[true,'email is already exist'],
        required:[true,'the email is required']

    },
    password:{
        type:String,
        required:[true,'the password is required'],
        select:false

        
    },
    bio:String,
    profile_image:{
        type:String,
        default:'https://ik.imagekit.io/xwuchpfoy/cohort-2-instaclone/hero_jmqTo_Zev?updatedAt=1771926250025'
    }
})

let usermodel = mongoose.model('user',userSchema)
module.exports = usermodel
