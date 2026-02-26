let mongoose = require('mongoose')
let likeSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'posts',
        required: [true, 'the post is required']
    },
    user: {
        type: String,
        required: [true, 'the username is required']
    },
}, {
    timestamps: true
}
)   
likeSchema.index({ post: 1, user: 1 }, { unique: true })
let likemodel = mongoose.model('likes-14', likeSchema)
module.exports = likemodel