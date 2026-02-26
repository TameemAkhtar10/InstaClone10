const express = require('express');
let cors = require('cors')
const cookieParser = require('cookie-parser');
const authrouter = require('./Routes/auth.router');
let postrouter = require('./Routes/post.router')
let userrouter = require('./Routes/user.router')
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
      origin: 'http://localhost:5173',
    credentials: true
}))
app.use(express.static('./public'));
console.log('authrouter:', authrouter)
console.log('postrouter:', postrouter)

app.use('/api/auth', authrouter);
app.use('/api/posts',postrouter);
app.use ('/api/user',userrouter)

module.exports = app;
