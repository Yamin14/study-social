import { useEffect, useState } from "react"
import Spinner from "../layout/Spinner";
import useAlertStore from "../../store/alertStore";
import api from "../../api/api";
import PersonCard from "./PersonCard";
import useAuthStore from "../../store/authStore";

const Connections = () => {
    const [loading, setLoading] = useState(true);
    const { addAlert } = useAlertStore();
    const { user } = useAuthStore();

    // fetch connections
    const [connections, setConnections] = useState<any[]>([]);
    const [status, setStatus] = useState<string>('accepted');

    useEffect(() => {
        const fetchConnections = async () => {
            try {
                setLoading(true);
                const res = await api.get(`/connections/${user._id}`);
                setConnections(res.data.connections);

            } catch (error) {
                addAlert("Error fetching connections", 'error');
            } finally {
                setLoading(false);
            }
        }
        fetchConnections();
    }, []);

    // return
    if (loading) {
        return <Spinner />
    }

    return (
        <main className="content-area">
            <div className="container">
                <div className="main-content">
                    {/* Page Title */}
                    <h1>Connections</h1>

                    {/* Tabs */}
                    <div className="tabs-container">
                        <div className="tabs-header">
                            <button
                                onClick={() => setStatus('accepted')}
                                className={`tab-btn ${status === 'accepted' && 'active'}`}>
                                Connections
                            </button>
                            <button
                                onClick={() => setStatus('pending')}
                                className={`tab-btn ${status === 'pending' && 'active'}`}>
                                Pending Requests
                            </button>
                        </div>

                        <div className="tab-content">
                            {/* Connections List */}
                            <div className="people-grid">
                                {connections.filter(c => c.status === 'accepted').length === 0 && status === 'accepted' && (
                                    <p>No connections.</p>
                                )}
                                {connections.filter(c => c.status === 'pending').length === 0 && status === 'pending' && (
                                    <p>No pending requests.</p>
                                )}

                                {connections.length > 0 && (
                                    connections.filter(c => c.status === status)
                                        .map((conn, index) => (
                                            <PersonCard person={conn.user} key={index}
                                                type={conn.status} connId={conn._id} />
                                        ))
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    )
}

export default Connections