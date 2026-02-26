import React from 'react'
import { UsePost } from '../hooks/usepost';

const Post = ({ user, post,handleunlikepost,handlelikepost }) => {
    console.log("Rendering Post component with post:", post);
    console.log("Post user:", user.username);
    console.log(user.profile_image)
    console.log("Post isliked:", user);

    const { feed } = UsePost();
    console.log("Current feed in Post component:", feed);
   

    return (
        <div className="post">

            <div className="user">
                <div className="profile-pic">
                    <img src={user?.profile_image} alt="" />
                </div>
                <span className="username">{user?.username}</span>
            </div>

            <img
                src={post?.image_url}
                alt="post"
                className="post-img"
            />


            <div className="icons">
                <div className="left">
                    <button onClick={()=>{
                        post?.isliked ?handleunlikepost(post._id):handlelikepost(post._id)
                    }}>
                        {post?.isliked ? (
                            <i className="ri-heart-3-fill filled"></i>
                        ) : (
                            <i className="ri-heart-3-line blank"></i>
                        )}
                    </button>

                    <button
                    ><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M7.29117 20.8242L2 22L3.17581 16.7088C2.42544 15.3056 2 13.7025 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C10.2975 22 8.6944 21.5746 7.29117 20.8242ZM7.58075 18.711L8.23428 19.0605C9.38248 19.6745 10.6655 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 13.3345 4.32549 14.6175 4.93949 15.7657L5.28896 16.4192L4.63416 19.3658L7.58075 18.711Z"></path></svg></button>
                    <button><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13 14H11C7.54202 14 4.53953 15.9502 3.03239 18.8107C3.01093 18.5433 3 18.2729 3 18C3 12.4772 7.47715 8 13 8V3L23 11L13 19V14Z"></path></svg></button>
                </div>

                <div className="right">
                    <button><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"></path></svg></button>
                </div>
            </div>

            <div className="bottom">
                <p className="caption">
                    {post?.caption}
                </p>
            </div>

        </div>
    )
}

export default Post
