let followermodel = require('../models/follow.model')
let usermodel = require('../models/user.model')


async function followusercontroller(req, res) {
    let followerusername = req.user.username;
    let followeeusername = req.params.username;

    if (followeeusername === followerusername) {
        return res.status(400).json({
            message: " you dont follow ur self"
        })
    }


    let isfollowuser = await followermodel.findOne({
        follower: followerusername,
        followee: followeeusername
    })
    if (isfollowuser) {
        return res.status(409).json({
            message: ` ur already follow   ${followeeusername}`
        })
    }
    let isfolloweeexist = await usermodel.findOne({
        username: followeeusername
    })
    if (!isfolloweeexist) {
        return res.status(404).json({
            message: "you are  trying to follow who doesn't exist   "
        })
    }
    let status = isfolloweeexist.isprivate ? "pending" : "accepted"
    let followrecord = await followermodel.create({
        follower: followerusername,
        followee: followeeusername,
        status: status


    })
    res.status(201).json({
        message: status === "pending" ? `follow request sent to ${followeeusername}` : `you are now following ${followeeusername}`,

        follow: followrecord
    })
}
async function acceptfollowrequestcontroller(req, res) {
    let followerusername = req.params.username
    let followee = req.user.username
    let followrecord = await followermodel.findOneAndUpdate({
        follower: followerusername,
        followee: followee,
        status: "pending"
    },
        {
            status: "accepted"
        },
        { new: true }
    )
    if (!followrecord) {
        return res.status(404).json({
            message: `no pending follow request from ${followerusername}`
        })
    }
    res.status(200).json({
        message: `you have accepted follow request from ${followerusername}`,
        follow: followrecord
    })
}

async function rejectfollowrequestcontroller(req, res) {
    let followerusername = req.params.username
    let followee = req.user.username    
    let followrecord = await followermodel.findOneAndUpdate({
        follower: followerusername,
        followee: followee,
        status: "pending"
    },
        {   
            status: "rejected"
        },
        { new: true }   
    )
    if (!followrecord) {
        return res.status(404).json({
            message: `no pending follow request from ${followerusername}`
        })
    }   
    res.status(200).json({
        message: `you have rejected follow request from ${followerusername}`,
        follow: followrecord                
        })
    }

async function unfollowusercontroller(req, res) {
    let followerusername = req.user.username;
    let followeeusername = req.params.username;
    if (followeeusername === followerusername) {
        return res.status(400).json({
            message: " you dont unfollow ur self"
        })
    }
    let isfollowuser = await followermodel.findOne({
        follower: followerusername,
        followee: followeeusername,
        status: "accepted"
        

    })
    if (!isfollowuser) {
        return res.status(409).json({
            message: ` ur not follow   ${followeeusername}`
        })

    }
    await followermodel.findByIdAndDelete(isfollowuser._id)
    res.status(200).json({
        message: `ur now unfollow ${followeeusername}`
    })
}

module.exports = {
    followusercontroller,
    unfollowusercontroller,
    acceptfollowrequestcontroller,
    rejectfollowrequestcontroller
}