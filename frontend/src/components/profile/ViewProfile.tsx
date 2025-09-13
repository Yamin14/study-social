import { useEffect, useState } from "react";
import { Link, useParams } from "react-router"
import useAlertStore from "../../store/alertStore";
import api from "../../api/api";
import Spinner from "../layout/Spinner";
import NotFound from "../layout/NotFound";
import useAuthStore from "../../store/authStore";

const ViewProfile = () => {
    const { userId } = useParams();
    const { user } = useAuthStore();
    const { addAlert } = useAlertStore();
    const [loading, setLoading] = useState(true);

    // fetch profile and posts
    const [profile, setProfile] = useState<any | null>(null);
    const [posts, setPosts] = useState<any[]>([]);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                const res = await api.get(`/users/${userId}`);
                setProfile(res.data.user);

                const postRes = await api.get(`/posts?userId=${userId}`);
                setPosts(postRes.data.posts);

            } catch (error) {
                addAlert('Error fetching profile data.', 'error');
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, [userId]);

    // return
    if (loading) {
        return <Spinner />;
    }

    if (!profile) {
        return <NotFound />
    }

    return (
        <main className="content-area">
            <div className="container">
                <div className="main-content">
                    {/* Profile Header */}
                    <section className="profile-header">
                        <img src={profile.avatar} alt={profile.name} className="profile-image-large" />
                        <h1 className="profile-name">{profile.name}</h1>

                        <pre className="profile-bio" style={{'whiteSpace': 'pre-wrap'}}>
                            {profile.bio || "No bio."}
                        </pre>

                        {userId === user._id && (
                            <div style={{ marginTop: '1.5rem' }}>
                                <Link to={`/profiles/${userId}/edit`} className="btn btn-primary">Edit Profile</Link>
                            </div>
                        )}
                    </section>

                    {/* Study Interests
                    <section className="card">
                        <h2>Study Interests</h2>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            <span style={{ background: 'var(--light-blue)', color: 'var(--primary-blue)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem' }}>Machine Learning</span>
                            <span style={{ background: 'var(--light-blue)', color: 'var(--primary-blue)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem' }}>Algorithms</span>
                            <span style={{ background: 'var(--light-blue)', color: 'var(--primary-blue)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem' }}>Data Structures</span>
                            <span style={{ background: 'var(--light-blue)', color: 'var(--primary-blue)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem' }}>Artificial Intelligence</span>
                            <span style={{ background: 'var(--light-blue)', color: 'var(--primary-blue)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem' }}>Web Development</span>
                            <span style={{ background: 'var(--light-blue)', color: 'var(--primary-blue)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem' }}>Database Systems</span>
                        </div>
                    </section> */}

                    {/* Recent Activity */}
                    <section className="card">
                        <h2>Posts</h2>

                        {posts.length > 0
                            ? (
                                <>
                                    <div style={{ borderLeft: '3px solid var(--primary-blue)', paddingLeft: '1rem', marginBottom: '1.5rem' }}>
                                        <p style={{ color: 'var(--dark-gray)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                                            {posts[0].text}
                                        </p>
                                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--medium-gray)' }}>
                                            <span>{posts[0].likes.length} likes</span>
                                            <span>{posts[0].comments.length} comments</span>
                                            <span>{posts[0].createdAt.slice(0, 10)}</span>
                                        </div>
                                    </div>

                                    <Link
                                        to={`/profiles/${userId}/posts`}
                                        state={{ posts }}
                                        className="cursor-pointer"
                                        style={{ color: 'var(--medium-gray)', backgroundColor: 'white', fontSize: '1.2rem', border: 'none' }}>
                                        View All
                                    </Link>
                                </>)
                            : (
                                <p>There are no posts.</p>
                        )}

                    </section>

                    {/* Stats */}
                    <section className="card">
                        <h2>Study Social Stats</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
                            <div>
                                {profile._id === user._id
                                    ? (<Link to='/connections' style={{ color: 'var(--primary-blue)', fontSize: '2rem', marginBottom: '0.25rem' }}>{profile.connectionCount}</Link>)
                                    : (<h3 style={{ color: 'var(--primary-blue)', fontSize: '2rem', marginBottom: '0.25rem' }}>{profile.connectionCount}</h3>)}
                                <p style={{ color: 'var(--medium-gray)', margin: 0, fontSize: '0.875rem' }}>Connections</p>
                            </div>
                            <div>
                                <h3 style={{ color: 'var(--primary-blue)', fontSize: '2rem', marginBottom: '0.25rem' }}>{posts.length}</h3>
                                <p style={{ color: 'var(--medium-gray)', margin: 0, fontSize: '0.875rem' }}>Posts</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    )
}

export default ViewProfile