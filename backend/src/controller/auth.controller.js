

let usermodel = require('../models/user.model')
let jwt = require('jsonwebtoken')
let bcrypt = require('bcrypt')

async function registercontroller (req, res)  {
    let { username, email, password, bio, profile_image } = req.body;


    let isuserexist = await usermodel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (isuserexist) {
        let message = 'user exist'
        if (isuserexist.username === username) {
            message = "username is exist"
        }
        else {
            message = 'email is exist '
        }
        return res.status(401).json({
            message
        })
    }
    let hash =await bcrypt.hash(password,10)
    let user = await usermodel.create({
        username,
        email,
        bio,
        profile_image,
        password: hash

    })

    let token = jwt.sign({
        id: user._id,
        username : user.username

    }, process.env.jwt_Secret, { expiresIn: '1d' })


    res.cookie('token', token)

    res.status(201).json({
        message: 'account created successfulyy',
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profile_image: user.profile_image,
        }

    })


}
async function logincontroller (req,res){
    let {username,email,password} = req.body

    let user = await usermodel.findOne({
        $or: [
            {
                username:username
            },
             {
                email:email
            }
        ]
    }).select('+password') 
    if(!user){
        return res.status(404).json ({
            message:"user to hai hi ni yr ye"
        })
    }
    let isvalidpassword =await bcrypt.compare(password,user.password)
    

    if(!isvalidpassword){
        return res.status(401).json({
            message:'bhai password  glt dala hai tu '
        })
    }
    let token = jwt.sign({
        id:user._id,
        username : user.username
    },process.env.jwt_Secret,{expiresIn:'1d'})

    res.cookie ('token',token)
    res.status(200).json({
        message:'log in successfullyy',
        user:{
            username:user.username,
            bio:user.bio,
            id:user._id,
            email:user.email,
            profileimage:user.profile_image,
        }
    })
}
 async function getmecontroller(req,res) {
    userid = req.user.id 


    let user = await usermodel.findById(userid)

    res.status (200).json({
        message : "our data get successfullyy",
        users : {
            username : user.username,
            email: user.email,
            bio : user.bio,
            profile_image : user.profile_image
        }
    })

 }


module.exports = {
    registercontroller,
    logincontroller,
    getmecontroller
}