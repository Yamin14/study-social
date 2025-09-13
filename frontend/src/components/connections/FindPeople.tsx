import { useEffect, useState } from "react"
import PersonCard from "./PersonCard"
import useAlertStore from "../../store/alertStore";
import Spinner from "../layout/Spinner";
import api from "../../api/api";

const FindPeople = () => {
    const [loading, setLoading] = useState(true);
    const { addAlert } = useAlertStore();
    const [searchTerm, setSearchTerm] = useState('');

    // find people
    const [people, setPeople] = useState<any[]>([]);
    useEffect(() => {
        const findPeople = async () => {
            try {
                setLoading(true);
                const res = await api.get('/connections/find-people');
                setPeople(res.data.people);

            } catch (error) {
                addAlert("Couldn't find people", 'error');
            } finally {
                setLoading(false);
            }
        }
        findPeople();
    }, [])

    // return
    if (loading) {
        return <Spinner />
    }

    return (
        <main className="content-area">
            <div className="container">
                <div className="main-content">
                    {/* Page Title */}
                    <h1>Find People</h1>
                    <p className="text-muted mb-2">Discover fellow students and expand your study network</p>

                    {/* Search Bar */}
                    <div className="card mb-2">
                        <form className="post-form">
                            <input
                                type="text"
                                className="form-input"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search by name..."
                                style={{ marginBottom: 0 }}
                            />
                        </form>
                    </div>

                    {/* People Grid */}
                    {people.length === 0
                        ? <p>No people found.</p>
                        : (
                            <div className="people-grid">
                                {people.filter(p => p.name.includes(searchTerm)).map((person, index) => (
                                    <PersonCard person={person} key={index}
                                        type={person.status === 'requestSent' ? 'sent' : 'none'} />
                                ))}
                            </div>
                        )}
                </div>
            </div>
        </main>
    )
}

export default FindPeople