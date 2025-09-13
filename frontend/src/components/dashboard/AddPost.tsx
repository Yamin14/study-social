import { useState } from "react";
import useAlertStore from "../../store/alertStore";
import usePostStore from "../../store/postStore";
import api from "../../api/api";

const AddPost = () => {
    const { addAlert } = useAlertStore();
    const { addPost } = usePostStore();

    //add post
    const [text, setText] = useState('');
    const [uploading, setUploading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        e.preventDefault();
        setText(e.target.value);
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!text.trim()) {
            addAlert("Post cannot be empty", "error");
            return;
        }
        try {
            setUploading(true);
            const res = await api.post('/posts', { text });
            addAlert(res.data.message, "success");
            addPost(res.data.post);
            setText('');
        } catch (error) {
            addAlert("Failed to create post", "error");
        } finally {
            setUploading(false);
        }
    };

    return (
        <>
            {/* Post Creator */}
            <section className="post-creator">
                <form className="post-form" onSubmit={handleSubmit}>
                    <textarea
                        className="post-textarea"
                        placeholder="Share your study progress, ask questions, or help fellow students..."
                        onChange={handleChange}
                        value={text}
                        rows={3}
                    ></textarea>
                    <div className="post-actions">
                        <button type="submit" className="post-submit-btn">
                            Share Post
                        </button>
                    </div>
                </form>
            </section>

            {uploading && <p className="text-center">Uploading...</p>}
        </>
    )
}

export default AddPost