import { create } from 'zustand';

interface PostsState {
    posts: any[];
    setPosts: (posts: any) => void;
    addPost: (post: any) => void;
    updatePost: (postId: string, updatedPost: any) => void;
    deletePost: (postId: string) => void;
}

const usePostStore = create<PostsState>((set) => ({
    posts: [],
    setPosts: (posts) => set({ posts }),
    addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
    updatePost: (postId, updatedPost) => set((state) => ({
        posts: state.posts.map((post) =>
            post.id === postId ? { ...post, ...updatedPost } : post
        )
    })),
    deletePost: (postId) => set((state) => ({
        posts: state.posts.filter((post) => post._id !== postId)
    }))
}));

export default usePostStore;