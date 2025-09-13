import { useEffect, useState } from "react";
import usePostStore from "../../store/postStore";
import AddPost from "./AddPost";
import useAlertStore from "../../store/alertStore";
import api from "../../api/api";
import FeedPost from "./FeedPost";

const Feed = () => {
    const { posts, setPosts } = usePostStore();
    const { addAlert } = useAlertStore();
    const [loading, setLoading] = useState(true);

    //fetch posts
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const res = await api.get("/posts/feed");
                setPosts(res.data.posts);
            } catch (error) {
                addAlert("Error fetching posts", "error");
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    //return
    if (loading) {
        return <p>Loading posts...</p>;
    }

    return (
        <main className="content-area">
            <div className="container">
                <div className="main-content">
                    <AddPost />

                    {/* Posts Feed */}
                    <section className="posts-feed">
                        {/* Posts */}
                        {posts.length > 0
                            ? posts.map(post => {
                                return <FeedPost key={post._id} post={post} />
                            })
                            : (<div className="text-center">There are no posts in your feed.</div>)}
                    </section>
                </div>
            </div>
        </main>
    )
}

export default Feed