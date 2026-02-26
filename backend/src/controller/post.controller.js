const jwt = require('jsonwebtoken')
let postmodel = require('../models/post.model')
let likemodel = require('../models/like.model')
let ImageKit = require('imagekit')

let imageKit = new ImageKit({
  publicKey: 'public_hXfvl/Z1PRAZKQGXmWxGQhi/8oM=',
  privateKey: process.env.PRIVATE_KEY,
  urlEndpoint: 'https://ik.imagekit.io/14v2j8l7u'
})


async function createpostcontroller(req, res) {


  try {

    console.log("USER:", req.user)
    console.log("FILE:", req.file)

    if (!req.file) {
      return res.status(400).json({
        message: "Image file is required"
      })
    }

    let uploadResponse = await imageKit.upload({
      file: req.file.buffer.toString("base64"),
      fileName: `${req.user.id}_${Date.now()}`,
      folder: "cohort-2-instaclone",
    })

console.log(uploadResponse)
    let post = await postmodel.create({
      caption: req.body.caption,
      image_url: uploadResponse.url,
      user: req.user.id
    })

    res.status(201).json({
      message: "user post successfully",
      post
    })

  } catch (error) {
    console.log(error)
    res.status(500).json({
      message: "Something went wrong"
    })
  }
}
async function getpostcontroll(req, res) {


  let id = req.user.id

  let posts = await postmodel.find({
    user: id
  })
  if (posts.length === 0) {
    return res.status(404).json({
      message: "you have  no posts "
    })
  }
  res.status(200).json({
    message: "posts fetched successfullyy",
    posts
  })

}
async function getpostdetailscontroller(req, res) {

  id = req.user.id
  postid = req.params.postid


  let post = await postmodel.findById(postid)
  console.log(post);
  if (!post) {
    return res.status(404).json({
      message: 'user posts not found'
    })
  }
  let isvaliduser = post.user.toString() === id
  if (!isvaliduser) {
    return res.status(403).json({
      message: " sb user check ni kr skte h post"
    })
  }
  return res.status(200).json({
    message: "user post fetched successullyy",
    post
  })
}
async function likepostcontroller(req, res) {
  let username = req.user.username
  let postid = req.params.postid
  let post = await postmodel.findById(postid)
  if (!post) {
    return res.status(404).json({
      message: "post not found"
    })
  }
  let existingLike = await likemodel.findOne({
    post: postid,
    user: username
  })

  if (existingLike) {
    return res.status(409).json({
      message: "already liked this post"
    })
  }
  let like = await likemodel.create({
    post: postid,
    user: username
  })
  res.status(201).json({
    message: " post liked successfullyy",
    like
  })
}
async function unlikepostcontroller (req,res){
  let postid = req.params.postid
  let username = req.user.username


  let isliked = await likemodel.findOne ({
    post:postid,
    user:username
  })
  if (!isliked) {
    return res.status (400).json ({
      message:'post to like hi ni h '
    })
  }
  await likemodel.findOneAndDelete({_id:isliked._id})

  return res.status(200).json ({
    message :'post unliked successfully'
  })
}

async function getfeedcontroller(req, res) {
  try {
    let user = req.user;
    
    console.log('================');
    console.log('🔍 req.user:', user);
    console.log('🔍 username:', user?.username);
    console.log('================');

    if (!user) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    let posts = await Promise.all(
      (await postmodel.find().populate('user').lean()).map(async (post) => {
        let isliked = await likemodel.findOne({
          user: user.username,
          post: post._id
        });
        
        console.log(`Post ${post._id}:`);
        console.log('  - Searching for user:', user.username);
        console.log('  - Like found:', isliked);
        console.log('  - isliked:', !!isliked);
        
        post.isliked = !!isliked;
        return post;
      })
    );

    res.status(200).json({
      message: 'posts fetched successfully',
      posts
    });
  } catch (error) {
    console.log('❌ Error:', error);
    res.status(500).json({ message: error.message });
  }
}


module.exports = {
  createpostcontroller,
  getpostcontroll,
  getpostdetailscontroller,
  likepostcontroller,
  unlikepostcontroller,
  getfeedcontroller
}
