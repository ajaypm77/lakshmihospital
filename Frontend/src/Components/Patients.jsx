import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Patients() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPatients = async () => {
            const token = localStorage.getItem('authToken');
            if (!token) {
                navigate('/');
                return;
            }

            try {
                const response = await axios.get('http://127.0.0.1:8000/patients', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                // DRF returns Array or {results: ...}
                const data = Array.isArray(response.data) ? response.data : response.data.results || [];
                setPatients(data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching patients:", err);
                setError("Failed to fetch patients. Please try again.");
                setLoading(false);
                if (err.response && err.response.status === 401) {
                    navigate('/'); // Redirect to login on unauthorized
                }
            }
        };

        fetchPatients();
    }, [navigate]);

    if (loading) return <div className="container mt-5">Loading...</div>;
    if (error) return <div className="container mt-5 text-danger">{error}</div>;

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Patient List</h2>
            <table className="table table-striped table-bordered">
                <thead className="thead-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.length > 0 ? (
                        patients.map((patient) => (
                            <tr key={patient.id}>
                                <td>{patient.id}</td>
                                <td>{patient.name}</td>
                                <td>{patient.email}</td>
                                <td>{patient.mob}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="text-center">No patients found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Patients;
