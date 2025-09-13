import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router"
import api from "../../api/api";
import useAlertStore from "../../store/alertStore";
import Spinner from "../layout/Spinner";
import usePostStore from "../../store/postStore";
import NotFound from "../layout/NotFound";
import useAuthStore from "../../store/authStore";
import Unauthorized from "../auth/Unauthorized";

const EditPost = () => {
    const { user } = useAuthStore();
    const { addAlert } = useAlertStore();
    const { updatePost } = usePostStore();
    
    const [loading, setLoading] = useState(false);
    const [post, setPost] = useState<any | null>(null);
    const [text, setText] = useState('');
    const nav = useNavigate();

    // fetch post data by id
    const { postId } = useParams();

    useEffect(() => {
        const fetchPost = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/posts/${postId}`);
                setPost(res.data.post);
                setText(res.data.post.text);
            } catch (error) {
                addAlert("Error fetching post data", "error");
            } finally {
                setLoading(false);
            }
        }
        fetchPost();
    }, [postId]);

    // update post
    const update = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.put(`/posts/${postId}`, {text});
            setPost(res.data.post);
            setText(res.data.post.text);
            updatePost(res.data.post._id, res.data.post);
            addAlert("Post updated successfully", "success");
            nav('/');

        } catch (error) {
            addAlert("Error updating post", "error");
        }
    }

    // loading
    if (loading) {
        return <Spinner />
    }

    // post not found
    if (!post) {
        return <NotFound />
    }

    // unauthorized
    if (post.author._id !== user._id) {
        return <Unauthorized />
    }

    return (
        <main className="content-area">
            <div className="container">
                <div className="main-content">
                    {/* Post Creator */}
                    <section className="post-creator">
                        <form className="post-form" onSubmit={update}>
                            <textarea
                                className="post-textarea"
                                placeholder="Share your study progress, ask questions, or help fellow students..."
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                rows={3}
                            ></textarea>
                            <div className="post-actions">
                                <button 
                                    type="submit"
                                    className="post-submit-btn">
                                    Update Post
                                </button>
                                <button
                                    onClick={() => nav(-1)}
                                    className="btn">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </section>

                </div>
            </div>
        </main>
    )
}

export default EditPost

function useAlert(): { addAlert: any; } {
    throw new Error("Function not implemented.");
}
