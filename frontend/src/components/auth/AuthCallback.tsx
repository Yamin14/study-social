import { useEffect } from "react";
import { useNavigate } from "react-router"
import useAlertStore from "../../store/alertStore";
import Spinner from "../layout/Spinner";
import api from "../../api/api";
import useAuthStore from "../../store/authStore";

const AuthCallback = () => {
    const nav = useNavigate();
    const { addAlert } = useAlertStore();
    const { setUser } = useAuthStore();

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const res = await api.get('/users/me');
                setUser(res.data.user);
                nav('/');
            } catch (error) {
                console.log("Login failed");
                addAlert("Login failed", 'error');
                nav('/auth/login');
            }
        }
        verifyUser();
    }, [nav])

    return (
        <Spinner />
    )
}

export default AuthCallback