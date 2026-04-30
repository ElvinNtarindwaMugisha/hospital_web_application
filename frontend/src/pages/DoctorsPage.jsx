import React, { useState, useEffect } from 'react';

export default function DoctorsPage() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        fullName: '',
        specialization: '',
        department: '',
        availability: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });

    const API_URL = 'http://localhost:8080/api/doctors';

    const fetchDoctors = async () => {
        try {
            setLoading(true);
            const response = await fetch(API_URL);
            if (response.ok) {
                const data = await response.json();
                setDoctors(data);
            } else {
                setStatus({ type: 'error', message: 'Failed to fetch doctors list.' });
            }
        } catch (error) {
            console.error('Error fetching doctors:', error);
            setStatus({ type: 'error', message: 'Could not connect to the server.' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus({ type: 'success', message: 'Doctor added successfully!' });
                setFormData({ fullName: '', specialization: '', department: '', availability: '' });
                fetchDoctors(); // Refresh the list
            } else {
                setStatus({ type: 'error', message: 'Failed to add doctor.' });
            }
        } catch (error) {
            console.error('Error submitting doctor:', error);
            setStatus({ type: 'error', message: 'Could not connect to the server.' });
        }
    };

    return (
        <div className="page-container">
            <div className="card">
                <h2>Add New Doctor</h2>
                {status.message && (
                    <div className={`status-message ${status.type === 'success' ? 'status-success' : 'status-error'}`}>
                        {status.message}
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            placeholder="Dr. John Doe"
                        />
                    </div>
                    <div className="form-group">
                        <label>Specialization</label>
                        <input
                            type="text"
                            name="specialization"
                            value={formData.specialization}
                            onChange={handleChange}
                            required
                            placeholder="Cardiologist"
                        />
                    </div>
                    <div className="form-group">
                        <label>Department</label>
                        <input
                            type="text"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                            placeholder="Cardiology Dept"
                        />
                    </div>
                    <div className="form-group">
                        <label>Availability</label>
                        <input
                            type="text"
                            name="availability"
                            value={formData.availability}
                            onChange={handleChange}
                            required
                            placeholder="Mon-Fri, 08:00-15:00"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Add Doctor</button>
                </form>
            </div>

            <div className="card">
                <h2>Our Doctors</h2>
                {loading ? (
                    <p>Loading doctors...</p>
                ) : doctors.length > 0 ? (
                    <div className="doctors-grid">
                        {doctors.map((doctor, index) => (
                            <div key={index} className="card doctor-card">
                                <h3>{doctor.fullName}</h3>
                                <span className="badge">{doctor.department}</span>
                                <p><strong>Specialization:</strong> {doctor.specialization}</p>
                                <p><strong>Availability:</strong> {doctor.availability}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No doctors currently available.</p>
                )}
            </div>
        </div>
    );
}
