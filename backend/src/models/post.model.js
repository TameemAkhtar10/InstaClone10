let mongoose = require ('mongoose')


let postsSchema = new mongoose.Schema({
    caption:{
        type:String,
        default:''
    },
    image_url:{
        type:String,
        required:[true,'bina image k m kaise post create kru ??']
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:[true ,'bina user id k m post kaise create kru bhai ??']
    }
})

let postmodel = mongoose.model('post',postsSchema)
module.exports = postmodel 