import { useNavigate } from "react-router";
import useAuthStore from "../../store/authStore";
import { useEffect, useState } from "react";
import api from "../../api/api";
import useAlertStore from "../../store/alertStore";
import usePostStore from "../../store/postStore";

interface Props {
    post: any;
}

const FeedPost = ({ post }: Props) => {
    const nav = useNavigate();
    const { user } = useAuthStore();
    const { addAlert } = useAlertStore();
    const { deletePost } = usePostStore();

    const [liked, setLiked] = useState<boolean>(false);
    const [likes, setLikes] = useState<number>();

    const [confirm, setConfirm] = useState(false);

    //set likes
    useEffect(() => {
        setLikes(post.likes.length);
        setLiked(post.likes.includes(user._id));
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
                res = await api.put(`/posts/${post._id}/unlike`);
            } else {
                res = await api.put(`/posts/${post._id}/like`);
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

        } catch (error) {
            addAlert("Error deleting post", "error");
        }
    }

    // return
    return (
        <article className="card">
            <div className="justify-between">
                <div className="card-header">
                    <img src={post.author.avatar} alt={post.username} onClick={() => nav(`/profiles/${post.author._id}`)} className="card-avatar cursor-pointer" />
                    <div className="card-user-info">
                        <h4 onClick={() => nav(`/profiles/${post.author._id}`)} className="cursor-pointer">{post.author.name}</h4>
                        <p>Created At: {post.createdAt.slice(0, 10)}</p>
                    </div>
                </div>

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
                <pre style={{ fontFamily: 'Helvetica', whiteSpace: 'pre-wrap' }}>{post.text}</pre>
            </div>
            <div className="card-actions">
                <button
                    className={`card-action ${liked ? 'liked' : ''}`}
                    onClick={handleLikeToggle}>
                    <i className="fas fa-thumbs-up" />
                    <span>{likes} likes</span>
                </button>
                <button className="card-action" onClick={() => nav(`/posts/${post._id}`)}>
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
        </article>
    )
}

export default FeedPost