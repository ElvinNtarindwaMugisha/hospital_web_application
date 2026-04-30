import React, { useState, useEffect } from 'react';

export default function AppointmentsList() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState({ type: '', message: '' });

    const API_URL = 'http://localhost:8080/api/appointments';

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            const response = await fetch(API_URL);
            if (response.ok) {
                const data = await response.json();
                setAppointments(data);
            } else {
                setStatus({ type: 'error', message: 'Failed to fetch appointments.' });
            }
        } catch (error) {
            console.error('Error fetching appointments:', error);
            setStatus({ type: 'error', message: 'Could not connect to the server.' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const handleCancelClick = async (appointmentId) => {
        if (!window.confirm('Are you sure you want to cancel this appointment?')) return;

        try {
            const response = await fetch(`${API_URL}/${appointmentId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setStatus({ type: 'success', message: 'Appointment cancelled successfully!' });
                fetchAppointments(); // refresh
            } else {
                setStatus({ type: 'error', message: 'Failed to cancel appointment.' });
            }
        } catch (error) {
            console.error('Error cancelling appointment:', error);
            setStatus({ type: 'error', message: 'Could not connect to the server.' });
        }
    };

    return (
        <div className="page-container">
            <div className="card">
                <h2>All Appointments</h2>
                {status.message && (
                    <div className={`status-message ${status.type === 'success' ? 'status-success' : 'status-error'}`}>
                        {status.message}
                    </div>
                )}

                {loading ? (
                    <p>Loading appointments...</p>
                ) : appointments.length > 0 ? (
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Patient Name</th>
                                    <th>Patient ID</th>
                                    <th>Doctor</th>
                                    <th>Date</th>
                                    <th>Time Slot</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((appt) => (
                                    <tr key={appt.id}>
                                        <td>{appt.id}</td>
                                        <td>{appt.patientName}</td>
                                        <td>{appt.patientId}</td>
                                        <td>{appt.doctorId}</td>
                                        <td>{appt.appointmentDate}</td>
                                        <td>{appt.timeSlot}</td>
                                        <td>
                                            <button
                                                className="btn btn-danger"
                                                onClick={() => handleCancelClick(appt.id)}
                                            >
                                                Cancel
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p>No appointments scheduled.</p>
                )}
            </div>
        </div>
    );
}
