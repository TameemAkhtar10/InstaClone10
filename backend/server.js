require('dotenv').config()
let app = require('./src/app')
let connecttoDB = require('./src/config/database')




connecttoDB()
let port = 3000
app.listen(port,()=>{
    console.log(`server is running on port ${port}` );
})