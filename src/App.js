import React, { useState, useEffect } from 'react';
import './App.css';
import AppointmentList from './components/AppointmentList';
import AppointmentModal from './components/AppointmentModal';
import ConfirmModal from './components/ConfirmModal';
import Toast from './components/Toast';

const API_URL = 'http://localhost:5000/api';

function App() {
    const [appointments, setAppointments] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingAppointment, setEditingAppointment] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [toast, setToast] = useState({ show: false, message: '', type: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async() => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/appointments`);
            const data = await response.json();
            setAppointments(data.appointments || []);
        } catch (error) {
            showToast('Failed to fetch appointments', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showToast = (message, type) => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
    };

    const handleAddNew = () => {
        setEditingAppointment(null);
        setShowModal(true);
    };

    const handleEdit = (appointment) => {
        setEditingAppointment(appointment);
        setShowModal(true);
    };

    const handleDeleteClick = (id) => {
        setDeleteId(id);
        setShowConfirmModal(true);
    };

    const handleDelete = async() => {
        try {
            const response = await fetch(`${API_URL}/appointments/${deleteId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                showToast('Appointment deleted successfully', 'success');
                fetchAppointments();
            } else {
                showToast('Failed to delete appointment', 'error');
            }
        } catch (error) {
            showToast('Failed to delete appointment', 'error');
        }
        setShowConfirmModal(false);
        setDeleteId(null);
    };

    const handleSave = async(appointmentData) => {
        try {
            const url = editingAppointment ?
                `${API_URL}/appointments/${editingAppointment.appointment_id}` :
                `${API_URL}/appointments`;

            const method = editingAppointment ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(appointmentData),
            });

            if (response.ok) {
                showToast(
                    editingAppointment ?
                    'Appointment updated successfully' :
                    'Appointment created successfully',
                    'success'
                );
                fetchAppointments();
                setShowModal(false);
            } else {
                const errorData = await response.json();
                showToast(errorData.error || 'Failed to save appointment', 'error');
            }
        } catch (error) {
            showToast('Failed to save appointment', 'error');
        }
    };

    return ( <
        div className = "App" >
        <
        header className = "app-header" >
        <
        h1 > Technician Appointment System < /h1> <
        button className = "btn btn-primary"
        onClick = { handleAddNew } >
        +Add New Appointment <
        /button> < /
        header >

        <
        main className = "app-main" > {
            loading ? ( <
                div className = "loading" > Loading appointments... < /div>
            ) : ( <
                AppointmentList appointments = { appointments }
                onEdit = { handleEdit }
                onDelete = { handleDeleteClick }
                />
            )
        } <
        /main>

        {
            showModal && ( <
                AppointmentModal appointment = { editingAppointment }
                onClose = {
                    () => setShowModal(false)
                }
                onSave = { handleSave }
                />
            )
        }

        {
            showConfirmModal && ( <
                ConfirmModal message = "Are you sure you want to delete this appointment?"
                onConfirm = { handleDelete }
                onCancel = {
                    () => setShowConfirmModal(false)
                }
                />
            )
        }

        {
            toast.show && < Toast message = { toast.message }
            type = { toast.type }
            />} < /
            div >
        );
    }

    export default App;