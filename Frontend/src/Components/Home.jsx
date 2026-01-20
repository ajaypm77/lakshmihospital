import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, Tab } from 'react-bootstrap';
import Patients from './Patients';
import DoctorsList from './DoctorsList';
import BookingList from './BookingList';
import BookAppointment from './BookAppointment';

function Home() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userData = localStorage.getItem('user');
        const token = localStorage.getItem('authToken');

        if (!token || !userData) {
            navigate('/');
            return;
        }
        try {
            setUser(JSON.parse(userData));
        } catch (e) {
            console.error("User data parse error", e);
            navigate('/');
        }
    }, [navigate]);

    if (!user) return <div className="container mt-5">Loading...</div>;

    const role = user.role || user.usertype; // Handle different naming conventions if any

    // Render logic based on Role
    const renderDashboard = () => {
        if (role === 'admin' || (user.is_superuser)) { // Check if superuser flag is stored or role is admin
            // Note: My backend returns 'role': 'admin' for superusers.
            return (
                <div className="admin-dashboard">
                    <h3>Admin Dashboard</h3>
                    <Tabs defaultActiveKey="patients" id="admin-tabs" className="mb-3">
                        <Tab eventKey="patients" title="Patients">
                            <Patients />
                        </Tab>
                        <Tab eventKey="doctors" title="Doctors">
                            <DoctorsList />
                        </Tab>
                        <Tab eventKey="bookings" title="Bookings">
                            <BookingList role="admin" />
                        </Tab>
                    </Tabs>
                </div>
            );
        } else if (role === 'doctor') {
            return (
                <div className="doctor-dashboard">
                    <h3>Doctor Dashboard</h3>
                    <p>Welcome, Dr. {user.name}</p>
                    <BookingList role="doctor" />
                </div>
            );
        } else {
            // Patient / Customer
            return (
                <div className="patient-dashboard">
                    <h3>Patient Dashboard</h3>
                    <p>Welcome, {user.name}</p>

                    <div className="row mt-4">
                        <div className="col-md-5">
                            <BookAppointment />
                        </div>
                        <div className="col-md-7">
                            <BookingList role="patient" />
                        </div>
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="container mt-4">
            {renderDashboard()}

            <div className="mt-5 text-end">
                <button className="btn btn-secondary btn-sm" onClick={() => {
                    localStorage.clear();
                    navigate('/');
                }}>Logout</button>
            </div>
        </div>
    );
}

export default Home;