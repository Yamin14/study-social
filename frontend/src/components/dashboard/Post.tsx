import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Spinner from "../layout/Spinner";
import useAlertStore from "../../store/alertStore";
import api from "../../api/api";
import useAuthStore from "../../store/authStore";
import CommentsSections from "./CommentsSections";
import usePostStore from "../../store/postStore";

const Post = () => {
    const { postId } = useParams();
    const [post, setPost] = useState<any | null>(null);
    const [comments, setComments] = useState<any[]>([]);

    const [loading, setLoading] = useState(true);
    const { addAlert } = useAlertStore();
    const { deletePost } = usePostStore();
    const nav = useNavigate();

    const { user } = useAuthStore();
    const [liked, setLiked] = useState<boolean>(false);
    const [likes, setLikes] = useState<number>();
    const [confirm, setConfirm] = useState(false);

    //fetch post and comments
    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                const postRes = await api.get(`/posts/${postId}`);
                setPost(postRes.data.post);
                setLikes(postRes.data.post.likes.length);
                setLiked(postRes.data.post.likes.includes(user._id));

                const commRes = await api.get(`/posts/${postId}/comments`);
                setComments(commRes.data.comments);

            } catch (error) {
                addAlert("Error fetching post", "error");
            } finally {
                setLoading(false);
            }
        }
        fetchPost();
    }, []);

    //hanlde like toggle
    const handleLikeToggle = async () => {
        if (liked) {
            setLiked(false);
        } else {
            setLiked(true);
        }

        try {
            let res;
            if (liked) {
                //unlike
                res = await api.put(`/posts/${postId}/unlike`);
            } else {
                res = await api.put(`/posts/${postId}/like`);
            }
            setLikes(res.data.likesCount);
        } catch (error) {
            addAlert("Error", "error");
        }
    }

    //delete post
    const handleDelete = async (postId: string) => {
        try {
            await api.delete(`/posts/${postId}`);
            deletePost(postId);
            addAlert("Post deleted", "success");
            setConfirm(false);
            nav("/");

        } catch (error) {
            addAlert("Error deleting post", "error");
        }
    }

    //return
    if (loading) {
        return <Spinner />;
    }

    return (
        <main className="content-area">
            <div className="container">
                <div className="main-content">
                    {/* Back Button */}
                    <div style={{ marginBottom: '1rem' }}>
                        <Link to="/" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                            ← Back to Feed
                        </Link>
                    </div>

                    {/* Main Post */}
                    <article className="card">
                        <div className="justify-between">
                            <div className="card-header">
                                <img src={post.author.avatar} alt={post.author.name} className="card-avatar cursor-pointer" onClick={() => nav(`/profiles/${post.author._id}`)} />
                                <div className="card-user-info">
                                    <h4 className="cursor-pointer" onClick={() => nav(`/profiles/${post.author._id}`)}>{post.author.name}</h4>
                                    <p>Created At: {post.createdAt.slice(0, 10)}</p>

                                </div>
                            </div>

                            {/* post options */}
                            {user._id === post.author._id && (
                                <div className="post-options">

                                    {/* Edit */}
                                    <button className='post-opt'
                                        onClick={() => {
                                            nav(`/posts/edit/${post._id}`);
                                        }}>Edit</button>

                                    {/* Delete */}
                                    <button className='post-opt'
                                        onClick={() => {
                                            setConfirm(!confirm);
                                        }}>Delete</button>
                                </div>
                            )}
                        </div>
                        <div className="card-content">
                            <pre style={{'fontFamily': 'Helvetica', 'whiteSpace': 'pre-wrap'}}>{post.text}</pre>
                        </div>
                        <div className="card-actions">
                            <button
                                className={`card-action ${liked ? 'liked' : ''}`}
                                onClick={handleLikeToggle}>
                                <i className="fas fa-thumbs-up" />
                                <span>{likes} likes</span>
                            </button>
                            <button className="card-action">
                                <i className="fas fa-comment" />
                                <span>{post.comments.length} comments</span>
                            </button>
                        </div>

                        {/* Confirm Delete */}
                        {confirm && (
                            <div className="confirm-delete">
                                <p className="label">Are you sure you want to delete this post?</p>
                                <div>
                                    <button className='btn del-btn' onClick={() => handleDelete(post._id)}>Yes</button>
                                    <button className='btn cancel-btn' onClick={() => setConfirm(false)}>No</button>
                                </div>
                            </div>
                        )}

                        {/* Comments Section */}
                        <CommentsSections post={post} comments={comments} setComments={setComments} />

                    </article>
                </div>
            </div>
        </main>
    )
}

export default Post