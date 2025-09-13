import { useLocation } from "react-router";
import NotFound from "../layout/NotFound";
import FeedPost from "../dashboard/FeedPost";

const ProfilePosts = () => {
    const location = useLocation();
    const { posts } = location.state;

    if (!posts) {
        return <NotFound />
    }

    return (
        <main className="content-area">
            <div className="container">
                <div className="main-content">
                    {/* Posts */}
                    <section className="posts-feed">
                    
                        {posts.length > 0
                            ? posts.map((post: any) => {
                                return <FeedPost post={post} />;
                            })
                            : (<div className="text-center">No posts</div>)}
                    
                    </section>
                </div>
            </div>
        </main>
    )
}

export default ProfilePosts