import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { getReleases, deleteRelease } from '../services/api';

export default function ReleaseList() {
    const [releases, setReleases] = useState([]);

    useEffect(() => {
        fetchReleases();
    }, []);

    const fetchReleases = async () => {
        try {
            const data = await getReleases();
            setReleases(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this release?')) {
            await deleteRelease(id);
            fetchReleases();
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h2>All releases</h2>
                <Link to="/releases/new" className="btn-primary">
                    New release <span>⊕</span>
                </Link>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Release</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {releases.map((r) => (
                        <tr key={r.id}>
                            <td>{r.name}</td>
                            <td>{format(new Date(r.release_date), 'MMMM d, yyyy')}</td>
                            <td>{r.status}</td>
                            <td style={{ textAlign: 'right' }}>
                                <Link to={`/releases/${r.id}`} className="action-btn">
                                    View 👁
                                </Link>
                                <button className="action-btn" onClick={() => handleDelete(r.id)}>
                                    Delete 🗑
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
