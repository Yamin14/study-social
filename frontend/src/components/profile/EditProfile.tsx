import { Link, useNavigate, useParams } from "react-router"
import useAuthStore from "../../store/authStore";
import Unauthorized from "../auth/Unauthorized";
import React, { useEffect, useState } from "react";
import Spinner from "../layout/Spinner";
import useAlertStore from "../../store/alertStore";
import api from "../../api/api";
import NotFound from "../layout/NotFound";

const EditProfile = () => {
    const { userId } = useParams();
    const { user, updateUser } = useAuthStore();
    const { addAlert } = useAlertStore();

    const [loading, setLoading] = useState<boolean>(true);
    const nav = useNavigate();

    const [profile, setProfile] = useState<any | null>(null);
    const [name, setName] = useState<string>('');
    const [bio, setBio] = useState<string>('');
    const [avatar, setAvatar] = useState<string>();
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                const res = await api.get(`/users/${userId}`);
                setProfile(res.data.user);
                setName(res.data.user.name);
                setBio(res.data.user.bio);
                setAvatar(res.data.user.avatar);

            } catch (error) {
                addAlert("Error fetching profile", "error");
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, []);

    //handle submit
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append('name', name);
            formData.append('bio', bio);
            if (file) {
                formData.append('dp', file);
            }
            
            const res = await api.put(`/users/${userId}`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            updateUser(res.data.user);

        } catch (error) {
            addAlert("Error while updating profile", "error");
        } finally {
            setLoading(false);
            nav(`/profiles/${userId}`);
        }
    }

    // return
    if (user._id !== userId) {
        return <Unauthorized />
    }

    if (loading) {
        return <Spinner />
    }

    if (!profile) {
        return <NotFound />
    }

    return (
        <main className="content-area">
            <div className="container">
                <div className="main-content">
                    {/* Page Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h1>Edit Profile</h1>
                        <Link to={`/profiles/${userId}`} className="btn btn-secondary">Cancel</Link>
                    </div>

                    {/* Profile Edit Form */}
                    <section className="card">
                        <form onSubmit={handleSubmit}>
                            {/* Profile Picture */}
                            <div className="form-group text-center">
                                <img src={avatar} alt="Profile Picture" style={{ width: '100px', height: '100px', borderRadius: '50%', border: '3px solid var(--primary-blue)', marginBottom: '1rem' }} />
                                <div>
                                    <p className="label">Change Picture</p>
                                    <input type="file" accept='image/*'
                                        onChange={(e) => {
                                            const selected = e.target.files?.[0];
                                            if (selected) {
                                                setFile(selected);
                                                setAvatar(URL.createObjectURL(selected));
                                            }
                                        }}
                                        className="btn btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }} />
                                </div>
                            </div>

                            {/* Basic Information */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-input"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Bio */}
                            <div className="form-group">
                                <label className="form-label">Bio</label>
                                <textarea
                                    name="bio"
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    className="form-textarea"
                                    placeholder="Tell other students about yourself, your interests, and your goals..."
                                    rows={4}
                                ></textarea>
                                </div>

                            {/* Contact Information */}
                            <h3 style={{ color: 'var(--primary-blue)', marginBottom: '1rem', marginTop: '2rem' }}>Contact Information</h3>

                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    value={user.email}
                                    readOnly
                                />
                            </div>

                            {/* Form Actions */}
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-gray)' }}>
                                <Link to={`/profiles/${userId}`} className="btn btn-secondary">Cancel</Link>
                                <button type="submit" className="btn btn-primary">Save Changes</button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    )
}

export default EditProfile