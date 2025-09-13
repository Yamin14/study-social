import { useRef, useState } from "react";
import useAlertStore from "../../store/alertStore";
import useAuthStore from "../../store/authStore";
import api from "../../api/api";
import { useNavigate } from "react-router";

interface Props {
    post: any;
    comments: any[];
    setComments: React.Dispatch<React.SetStateAction<any[]>>;
}

const CommentsSections = ({ post, comments, setComments }: Props) => {
    // comment states
    const [commentText, setCommentText] = useState('');
    const [commentLoading, setCommentLoading] = useState(false);

    // delete comment
    const [confirm, setConfirm] = useState(false);
    const [delComment, setDelComment] = useState('');

    // edit comment
    const [editComment, setEditComment] = useState(false);
    const [editCommentId, setEditCommentId] = useState('');

    // stores
    const { addAlert } = useAlertStore();
    const { user } = useAuthStore();
    const nav = useNavigate();

    // scroll to top
    const topRef = useRef<HTMLDivElement | null>(null);
    const scrollToTop = () => {
        topRef.current?.scrollIntoView({ behavior: 'smooth' });
    }

    // cancel
    const cancel = () => {
        setEditComment(false);
        setEditCommentId('');
        setCommentText('');
        setDelComment('');
        setConfirm(false);
    }

    //add comment
    const handleAddComment = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setCommentLoading(true);
            const res = await api.post(`/posts/${post._id}/comments`, { text: commentText });

            setComments([...comments, res.data.newComment]);
            addAlert(res.data.message, 'success');
        } catch (error) {
            addAlert("Error adding comment", "error");
        } finally {
            setCommentLoading(false);
            setCommentText('');
        }
    }

    //update comment
    const handleUpdateComment = async (e: React.FormEvent) => {
        e.preventDefault();
        setCommentLoading(true);
        try {
            const res = await api.put(`/posts/${post._id}/comments/${editCommentId}`, { text: commentText });
            const updatedComments = comments.map(comment =>
                comment._id === editCommentId ? res.data.comment : comment
            );
            setComments(updatedComments);
            addAlert(res.data.message, 'success');
            setEditComment(false);
            setEditCommentId('');
            setCommentText('');

        } catch (error) {
            addAlert("Error updating comment", "error");
        } finally {
            setCommentLoading(false);
        }
    }

    //delete comment
    const deleteComment = async (commentId: string) => {
        try {
            await api.delete(`/posts/${post._id}/comments/${commentId}`);
            const updatedComments = comments.filter(comment => comment._id !== commentId);
            setComments(updatedComments);
            addAlert("Comment deleted successfully", "success");
            setConfirm(false);
            setDelComment('');
        } catch (error) {
            addAlert("Error deleting comment", "error");
        }
    }

    //return
    return (
        <div className="comments-section">
            <div ref={topRef}></div>
            <h3 className="comments-header">Comments</h3>

            {/* Add Comment Form */}
            <form
                className="comment-form mb-2"
                onSubmit={editComment ? handleUpdateComment : handleAddComment}>
                <textarea
                    className="comment-input"
                    placeholder="Add a comment..."
                    rows={3}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                ></textarea>

                {/* Add or Save Comment */}
                <button type="submit" className="comment-submit-btn">
                    {editComment ? 'Save ' : 'Post '} Comment
                </button>

                {/* Cancel Edit */}
                {editComment && (
                    <button onClick={cancel} className="cancel-btn">
                        Cancel
                    </button>
                )}
            </form>

            {commentLoading && 
                <p>{editComment ? 'Updating' : 'Adding'} comment...</p>}

            {/* Comments */}
            {comments.length >= 0
                ? comments.map((comment: any) => (
                    <div className="comment">
                        <img onClick={() => nav(`/profiles/${comment.commentor._id}`)} src={comment.commentor.avatar} alt={comment.author} className="comment-avatar cursor-pointer" />
                        <div className="comment-content">
                            <h4 className="comment-author cursor-pointer" onClick={() => nav(`/profiles/${comment.commentor._id}`)}>{comment.commentor.name}</h4>
                            <p className="comment-text">{comment.text}</p>

                            {/* Comment Options */}
                            {comment.commentor._id === user._id && (
                                <div className="comment-options">

                                    {/* Edit */}
                                    <button className='comment-opt'
                                        onClick={() => {
                                            cancel();
                                            setEditComment(true);
                                            setCommentText(comment.text);
                                            setEditCommentId(comment._id);
                                            scrollToTop();
                                        }}>Edit</button>

                                    {/* Delete */}
                                    <button className='comment-opt'
                                        onClick={() => {
                                            cancel();
                                            setConfirm(true);
                                            setDelComment(comment._id);
                                        }}>Delete</button>
                                </div>
                            )}

                            {/* Confirm Delete */}
                            {confirm && comment._id === delComment && (
                                <div className="confirm-delete">
                                    <p className="label">Are you sure?</p>
                                    <div>
                                        <button className='btn del-btn' onClick={() => deleteComment(comment._id)}>Yes</button>
                                        <button className='btn cancel-btn' onClick={cancel}>No</button>
                                    </div>
                                </div>
                            )}
                        </div>
                        <p className="date">Created at {comment.createdAt.slice(0, 10)}</p>
                    </div>
                ))
                : <p>No comments yet. Be the first to comment!</p>}
        </div>
    )
}

export default CommentsSections