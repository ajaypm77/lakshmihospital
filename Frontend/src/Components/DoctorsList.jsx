import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DoctorsList = () => {
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axios.get('http://127.0.0.1:8000/doctor');
                setDoctors(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchDoctors();
    }, []);

    return (
        <div className="mt-4">
            <h4>Doctors List</h4>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                    </tr>
                </thead>
                <tbody>
                    {doctors.map(doc => (
                        <tr key={doc.id}>
                            <td>{doc.id}</td>
                            <td>{doc.doctor_name}</td>
                            <td>{doc.dept_name?.name || 'N/A'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default DoctorsList;
