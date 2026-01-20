import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BookAppointment = () => {
    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        name: '', email: '', mobile: '',
        gender: 'male', district: '', date: '',
        test: '', doctor_name: ''
    });

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                // Fetch doctors list (public endpoint)
                const res = await axios.get('/doctor/');
                setDoctors(res.data); // Generic List View returns Array directly or {results: []} depending on pagination.
                // My DoctorListView uses generics.ListAPIView. Default pagination might be off or on.
                // If existing implementation didn't have pagination, it returns list.
                // Let's assume list or handle both.
            } catch (err) {
                console.error("Error fetching doctors", err);
            }
        };
        fetchDoctors();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('authToken');
            await axios.post('/book/', formData, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            alert("Appointment Booked Successfully!");
            // Reset form or redirect
            setFormData({
                name: '', email: '', mobile: '',
                gender: 'male', district: '', date: '',
                test: '', doctor_name: ''
            });
        } catch (err) {
            alert("Booking Failed: " + (err.response?.data?.detail || err.message));
        }
    }

    return (
        <div className="card p-4">
            <h4>Book Appointment</h4>
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label>Patient Name</label>
                        <input className="form-control" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Email</label>
                        <input className="form-control" name="email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Mobile</label>
                        <input className="form-control" name="mobile" type="number" value={formData.mobile} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Date</label>
                        <input className="form-control" name="date" type="date" value={formData.date} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Doctor</label>
                        <select className="form-control" name="doctor_name" value={formData.doctor_name} onChange={handleChange} required>
                            <option value="">Select Doctor</option>
                            {doctors.length > 0 && doctors.map((doc) => (
                                <option key={doc.id} value={doc.doctor_name}>
                                    {doc.doctor_name} ({doc.dept_name?.name || doc.dept_id})
                                    {/* Handle serializer complexity if dept is nested or id */}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>District</label>
                        <input className="form-control" name="district" value={formData.district} onChange={handleChange} required />
                    </div>
                    <div className="col-md-12 mb-3">
                        <label>Test / Symptoms</label>
                        <textarea className="form-control" name="test" value={formData.test} onChange={handleChange} />
                    </div>
                </div>
                <button className="btn btn-success">Book Now</button>
            </form>
        </div>
    );
}

export default BookAppointment;
