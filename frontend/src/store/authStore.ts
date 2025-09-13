import { create } from 'zustand';

interface AuthState {
    user: any | null;
    isAUthenticated: boolean;
    setUser: (user: any) => void;
    updateUser: (newUser: any) => void;
    logout: () => void;
}

const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAUthenticated: false,
    setUser: (user) => {
        if (user.avatar) {
            set({ user, isAUthenticated: true })
        } else {
            set({
                user: { ...user, avatar: "https://www.shutterstock.com/image-vector/avatar-photo-default-user-icon-600nw-2345549599.jpg" },
                isAUthenticated: true
            })
        }
    },
    updateUser: (newUser) => {
        set({
            user: newUser
        })
    },
    logout: () => set({ user: null, isAUthenticated: false }),
}));

export default useAuthStore;