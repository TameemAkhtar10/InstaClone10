let mongoose = require('mongoose')

let followschema = new mongoose.Schema({
    follower: {
        type: String
    },
    followee: {
        type: String
    },
    status :{
        type : String,
        default : "pending" ,
        enum :{
            values : ["pending", "accepted", "rejected"],
             message : "status can only be pending, accepted or rejected"
        },
    }
},
    {
        timestamps: true,
    }
)
followschema.index({
    follower: 1,
    followee: 1
},
    {
        unique: true
    })


let followermodel = mongoose.model('followers', followschema)
module.exports = followermodel