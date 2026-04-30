import React, { useState, useEffect } from 'react';

export default function AppointmentPage() {
    const [doctors, setDoctors] = useState([]);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [formData, setFormData] = useState({
        patientName: '',
        patientId: '',
        doctorId: '', // Actually sending the selected doctor name or ID depending on the backend, assuming ID or String
        appointmentDate: '',
        timeSlot: '08:00-09:00'
    });

    const DOCTORS_API_URL = 'http://localhost:8080/api/doctors';
    const APPOINTMENTS_API_URL = 'http://localhost:8080/api/appointments';

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await fetch(DOCTORS_API_URL);
                if (response.ok) {
                    const data = await response.json();
                    setDoctors(data);
                    // Set default doctor ID if doctors are available
                    if (data.length > 0) {
                        setFormData(prev => ({ ...prev, doctorId: data[0].id || data[0].fullName }));
                    }
                }
            } catch (error) {
                console.error('Failed to fetch doctors for dropdown:', error);
            }
        };
        fetchDoctors();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(APPOINTMENTS_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus({ type: 'success', message: 'Appointment booked successfully!' });
                setFormData({
                    patientName: '',
                    patientId: '',
                    doctorId: doctors.length > 0 ? (doctors[0].id || doctors[0].fullName) : '',
                    appointmentDate: '',
                    timeSlot: '08:00-09:00'
                });
            } else {
                setStatus({ type: 'error', message: 'Failed to book appointment.' });
            }
        } catch (error) {
            console.error('Error submitting appointment:', error);
            setStatus({ type: 'error', message: 'Could not connect to the server.' });
        }
    };

    return (
        <div className="page-container">
            <div className="card">
                <h2>Book an Appointment</h2>
                {status.message && (
                    <div className={`status-message ${status.type === 'success' ? 'status-success' : 'status-error'}`}>
                        {status.message}
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Patient Name</label>
                        <input
                            type="text"
                            name="patientName"
                            value={formData.patientName}
                            onChange={handleChange}
                            required
                            placeholder="Jane Doe"
                        />
                    </div>
                    <div className="form-group">
                        <label>Patient ID</label>
                        <input
                            type="text"
                            name="patientId"
                            value={formData.patientId}
                            onChange={handleChange}
                            required
                            placeholder="PT-12345"
                        />
                    </div>
                    <div className="form-group">
                        <label>Doctor</label>
                        <select name="doctorId" value={formData.doctorId} onChange={handleChange} required>
                            {doctors.map((doctor, index) => (
                                // Assuming doctor object might have an `id`, otherwise fullback to `fullName` as identifier
                                <option key={index} value={doctor.id || doctor.fullName}>
                                    {doctor.fullName} ({doctor.specialization})
                                </option>
                            ))}
                            {doctors.length === 0 && <option value="" disabled>No doctors available</option>}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Appointment Date</label>
                        <input
                            type="date"
                            name="appointmentDate"
                            value={formData.appointmentDate}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Time Slot</label>
                        <select name="timeSlot" value={formData.timeSlot} onChange={handleChange} required>
                            <option value="08:00-09:00">08:00 - 09:00</option>
                            <option value="10:00-11:00">10:00 - 11:00</option>
                            <option value="14:00-15:00">14:00 - 15:00</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={doctors.length === 0}>
                        Book Appointment
                    </button>
                </form>
            </div>
        </div>
    );
}
