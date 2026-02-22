import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getRelease, createRelease, updateRelease, deleteRelease } from '../services/api';

const STEPS = [
    'All relevant GitHub pull requests have been merged',
    'CHANGELOG.md files have been updated',
    'All tests are passing',
    'Releases in Github created',
    'Deployed in demo',
    'Tested thoroughly in demo',
    'Deployed in production'
];

export default function ReleaseDetail({ isNew }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [releaseDate, setReleaseDate] = useState('');
    const [additionalInfo, setAdditionalInfo] = useState('');
    const [completedSteps, setCompletedSteps] = useState([]);

    useEffect(() => {
        if (!isNew && id) {
            loadRelease(id);
        } else {
            setName('');
            setReleaseDate('');
            setAdditionalInfo('');
            setCompletedSteps([]);
        }
    }, [id, isNew]);

    const loadRelease = async (releaseId) => {
        try {
            const data = await getRelease(releaseId);
            setName(data.name);
            setReleaseDate(data.release_date.split('T')[0]);
            setAdditionalInfo(data.additional_info || '');
            setCompletedSteps(data.completed_steps || []);
        } catch (error) {
            console.error(error);
        }
    };

    const handleToggleStep = (index) => {
        setCompletedSteps(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    const handleSave = async () => {
        if (!name || !releaseDate) {
            alert('Name and Date are required');
            return;
        }
        const payload = {
            name,
            release_date: releaseDate,
            additional_info: additionalInfo,
            completed_steps: completedSteps
        };

        try {
            if (isNew) {
                await createRelease(payload);
            } else {
                await updateRelease(id, payload);
            }
            navigate('/');
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this release?')) {
            await deleteRelease(id);
            navigate('/');
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h2>
                    <Link to="/">All releases</Link>
                    {name && <span> &gt; {name}</span>}
                </h2>
                {!isNew && (
                    <button className="btn-primary" style={{ backgroundColor: '#8b5cf6' }} onClick={handleDelete}>
                        Delete 🗑
                    </button>
                )}
            </div>

            <div className="card-body">
                <div className="form-row">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Target Version..."
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                    <input
                        type="date"
                        className="form-control"
                        value={releaseDate}
                        onChange={e => setReleaseDate(e.target.value)}
                    />
                </div>

                <div className="checklist">
                    {STEPS.map((step, idx) => (
                        <div key={idx} className="checklist-item">
                            <input
                                type="checkbox"
                                id={`step-${idx}`}
                                checked={completedSteps.includes(idx)}
                                onChange={() => handleToggleStep(idx)}
                            />
                            <label htmlFor={`step-${idx}`}>{step}</label>
                        </div>
                    ))}
                </div>

                <div className="form-group">
                    <label className="textarea-label">Additional remarks / tasks</label>
                    <textarea
                        className="textarea-control"
                        placeholder="Please enter any other important notes for the release"
                        value={additionalInfo}
                        onChange={e => setAdditionalInfo(e.target.value)}
                    ></textarea>
                </div>

                <div style={{ textAlign: 'right', marginTop: '20px' }}>
                    <button className="btn-primary" onClick={handleSave}>
                        Save ✓
                    </button>
                </div>
            </div>
        </div>
    );
}
