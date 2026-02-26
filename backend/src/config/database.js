let mongoose = require('mongoose')


async function connecttoDB() {
   await mongoose.connect(process.env.MONGO_URI)
    console.log('connect to db dear');
    
}
module.exports = connecttoDB
