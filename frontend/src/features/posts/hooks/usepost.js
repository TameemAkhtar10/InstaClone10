import { useContext, useEffect } from "react";
import { Postcontext } from "../post.context";
import { createpost, getfeed, likepost, unlikepost } from "../services/post.api";

export let UsePost = () => {
    let context = useContext(Postcontext)
    let { loading, setloading, feed, setfeed } = context

    let gethandlefeeed = async () => {
        try {
            setloading(true)
            let response = await getfeed()
            let postsData = response?.posts || response

            if (Array.isArray(postsData)) {
                setfeed([...postsData].reverse())
            } else {
                setfeed([])
            }
            setloading(false)
        } catch (err) {
            console.log(err)
            setfeed([])
            setloading(false)
        }
    }

    let handlecreatepost = async (imagefile, caption) => {
        try {
            setloading(true)
            let data = await createpost(imagefile, caption)
            let newPost = data?.post || data?.posts || data

            if (newPost && newPost.user) {
                setfeed(prevFeed => [newPost, ...prevFeed])
            } else {
                await gethandlefeeed()
            }
            setloading(false)
        } catch (err) {
            console.log(err)
            setloading(false)
        }
    }

    let handlelikepost = async (postid) => {
        setfeed(prevFeed => 
            prevFeed.map(post => 
                post._id === postid ? { ...post, isliked: true } : post
            )
        )
        try {
            await likepost(postid)
        } catch (err) {
            setfeed(prevFeed => 
                prevFeed.map(post => 
                    post._id === postid ? { ...post, isliked: false } : post
                )
            )
        }
    }

    let handleunlikepost = async (postid) => {
        setfeed(prevFeed => 
            prevFeed.map(post => 
                post._id === postid ? { ...post, isliked: false } : post
            )
        )
        try {
            await unlikepost(postid)
        } catch (err) {
            setfeed(prevFeed => 
                prevFeed.map(post => 
                    post._id === postid ? { ...post, isliked: true } : post
                )
            )
        }
    }

    useEffect(() => {
        if (!feed) {
            gethandlefeeed()
        }
    }, [])

    return { loading, setfeed, feed, gethandlefeeed, handlecreatepost, handlelikepost, handleunlikepost }
}