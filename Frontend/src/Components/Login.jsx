import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import axios from "axios";

function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        name: '',
        mob: '',
        usertype: 'patient' // Default
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("/login/", {
                username: formData.username,
                password: formData.password
            });

            if (response.status === 200) {
                console.log("Login successful:", response.data);
                const { access, refresh, user } = response.data;
                localStorage.setItem('authToken', access);
                localStorage.setItem('refreshToken', refresh);
                localStorage.setItem('user', JSON.stringify(user));

                navigate('/home');
            }
        } catch (error) {
            console.error("Login Error:", error);
            alert("Login Failed: " + (error.response?.data?.detail || "Invalid Credentials"));
        }
    }

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("/register/", formData);
            if (response.status === 201) {
                alert("Registration Successful! Please login.");
                setIsRegister(false);
                setFormData({ ...formData, name: '', mob: '', password: '' }); // Reset some fields
            }
        } catch (error) {
            console.error("Registration Error:", error);
            alert("Registration Failed: " + (error.response ? `Server Error: ${JSON.stringify(error.response.data)}` : `Network/Unknown Error: ${error.message}`));
        }
    }

    return (
        <div className="login-container">
            <div className="container mt-5 col-md-4">
                <div className="card p-4 shadow-sm">
                    <h3 className="text-center mb-3">{isRegister ? "Register" : "Login"}</h3>

                    <form onSubmit={isRegister ? handleRegister : handleLogin}>
                        {isRegister && (
                            <>
                                <div className="mb-3">
                                    <label>Name:</label>
                                    <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                                </div>
                                <div className="mb-3">
                                    <label>Mobile:</label>
                                    <input type="number" name="mob" className="form-control" value={formData.mob} onChange={handleChange} required />
                                </div>
                                <div className="mb-3">
                                    <label>Email:</label>
                                    <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                                </div>
                            </>
                        )}

                        <div className="mb-3">
                            <label>Username:</label>
                            <input type="text" name="username" className="form-control" value={formData.username} onChange={handleChange} required />
                        </div>

                        <div className="mb-3">
                            <label>Password:</label>
                            <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
                        </div>

                        {isRegister && (
                            <div className="mb-3">
                                <label>Role:</label>
                                <select name="usertype" className="form-control" value={formData.usertype} onChange={handleChange}>
                                    <option value="patient">Patient</option>
                                    <option value="doctor">Doctor</option>
                                </select>
                            </div>
                        )}

                        <button className="btn btn-primary w-100">{isRegister ? "Register" : "Login"}</button>
                    </form>

                    <div className="text-center mt-3">
                        <small>
                            {isRegister ? "Already have an account? " : "Don't have an account? "}
                            <span
                                className="text-primary pointer"
                                style={{ cursor: 'pointer' }}
                                onClick={() => setIsRegister(!isRegister)}
                            >
                                {isRegister ? "Login" : "Register"}
                            </span>
                        </small>
                    </div>
                </div>
            </div>
        </div>
    )

}
export default Login;