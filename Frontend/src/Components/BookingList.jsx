import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BookingList = ({ role }) => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem('authToken');
                const res = await axios.get('http://127.0.0.1:8000/book', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                // Check if res.data is array or paginated
                const data = Array.isArray(res.data) ? res.data : res.data.results || [];
                setBookings(data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching bookings", err);
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (loading) return <div>Loading bookings...</div>;

    return (
        <div className="mt-4">
            <h4>{role === 'doctor' ? "My Appointments" : "Booking History"}</h4>
            {bookings.length === 0 ? (
                <div className="alert alert-info">No bookings found.</div>
            ) : (
                <table className="table table-bordered table-hover">
                    <thead className="thead-light">
                        <tr>
                            <th>Date</th>
                            <th>Patient Name</th>
                            <th>Test/Condition</th>
                            <th>Doctor</th>
                            <th>Mobile</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking.id}>
                                <td>{booking.date}</td>
                                <td>{booking.name}</td>
                                <td>{booking.test}</td>
                                <td>{booking.doctor_name}</td>
                                <td>{booking.mobile}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default BookingList;
