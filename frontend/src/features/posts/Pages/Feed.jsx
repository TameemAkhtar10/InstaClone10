import React, { useEffect } from 'react'
import '../styles/feed.scss'
import Post from '../components/Post'
import { UsePost } from '../hooks/usepost'
import Navbar from '../../shared/components/Navbar'

const Feed = () => {
    // lowercase usePost behtar rahega
    const { feed, loading, gethandlefeeed, handleunlikepost, handlelikepost } = UsePost();

    useEffect(() => {
        gethandlefeeed();
    }, []);

    if (loading) return <h1>Feed is Loading...</h1>;

    // Check if feed is empty
    if (!feed || feed.length === 0)
         return <div>
            <Navbar />; 
            <h2 className="no-posts-message">No posts to display. Follow some users to see their posts here!</h2>
         </div>

    return (
        <main className="feed-page">
            <Navbar />
            <div className="feed">
                <div className="posts">
                    {feed && feed.map(post => {
                        if (!post?.user) return null;
                        return (
                            <Post
                                key={post._id || Math.random()}
                                user={post.user}
                                post={post}
                                handleunlikepost={handleunlikepost}
                                handlelikepost={handlelikepost}
                            />
                        )
                    })}
                </div>
            </div>
        </main>
    );
};
export default Feed