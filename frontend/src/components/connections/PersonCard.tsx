import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../../api/api";
import useAlertStore from "../../store/alertStore";

interface Props {
    person: any;
    type: string;
    connId?: string;
}

const PersonCard = ({ person, type, connId }: Props) => {
    const nav = useNavigate();
    const { addAlert } = useAlertStore();
    const [status, setStatus] = useState<string>(type);

    useEffect(() => {
        setStatus(type);
    }, [type]);

    // return
    return (
        <div className="people-card cursor-pointer" onClick={() => nav(`/profiles/${person._id}`)}>
            <img src={person.avatar} alt={person.name} className="people-avatar" />

            <h3 className="people-name">{person.name}</h3>

            {/* No Connection */}
            {status === 'none' && (
                <button className="connect-btn" onClick={async (e: React.MouseEvent) => {
                    e.stopPropagation();
                    try {
                        setStatus('sent');
                        const res = await api.post(`/connections/${person._id}`);
                        addAlert(res.data.message, 'success');
    
                    } catch (error) {
                        addAlert("Error sending request", 'error');
                    }

                }}>Connect</button>
            )}

            {/* Pending Request */}
            {status === 'pending' && (
                <div className="pending-request">
                    {/* Accept Request */}
                    <button className="accept-btn" onClick={async (e: React.MouseEvent) => {
                        e.stopPropagation();
                        try {
                            setStatus('accepted');
                            await api.put(`/connections/${connId}/accept`);
                            addAlert("Request accepted", 'success');
        
                        } catch (error) {
                            addAlert("Error accepting request", 'error');
                        }

                        }}>Accept</button>
                    
                    {/* Reject Request */}
                    <button className="reject-btn" onClick={async (e: React.MouseEvent) => {
                        e.stopPropagation();
                        try {
                            setStatus('none');
                            await api.delete(`/connections/${connId}`);
                            addAlert('Connection removed', 'success');
        
                        } catch (error) {
                            addAlert("Error rejecting request", 'error');
                        }

                        }}>Reject</button>
                </div>
            )}

            {/* Request Sent */}
            {status === 'sent' && (
                <button
                    className="sent-btn" 
                    onClick={async (e: React.MouseEvent) => e.stopPropagation()}>Request Sent</button>
            )}

        </div>
    )
}

export default PersonCard