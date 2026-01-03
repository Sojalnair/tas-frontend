import React from 'react';
import './AppointmentList.css';

const AppointmentList = ({ appointments, onEdit, onDelete }) => {
  const calculateDaysUntil = (appointmentDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const apptDate = new Date(appointmentDate);
    apptDate.setHours(0, 0, 0, 0);
    const diffTime = apptDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusClass = (status) => {
    const statusMap = {
      'Scheduled': 'status-scheduled',
      'In Progress': 'status-in-progress',
      'Completed': 'status-completed',
      'Cancelled': 'status-cancelled'
    };
    return statusMap[status] || '';
  };

  const getDaysUntilText = (days) => {
    if (days < 0) return `${Math.abs(days)} days ago`;
    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    return `In ${days} days`;
  };

  if (appointments.length === 0) {
    return (
      <div className="no-appointments">
        <p>No appointments found. Click "Add New Appointment" to create one.</p>
      </div>
    );
  }

  return (
    <div className="appointment-list">
      <table className="appointment-table">
        <thead>
          <tr>
            <th>Technician</th>
            <th>Customer</th>
            <th>Service Type</th>
            <th>Date</th>
            <th>Time</th>
            <th>Days Until</th>
            <th>Location</th>
            <th>Status</th>
            <th>Charge</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appointment) => {
            const daysUntil = calculateDaysUntil(appointment.appointment_date);
            return (
              <tr key={appointment.appointment_id}>
                <td>{appointment.technician_name}</td>
                <td>{appointment.customer_name}</td>
                <td>{appointment.service_type}</td>
                <td>{formatDate(appointment.appointment_date)}</td>
                <td>{appointment.appointment_time}</td>
                <td className="days-until">{getDaysUntilText(daysUntil)}</td>
                <td className="location-cell">{appointment.location}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </td>
                <td>${parseFloat(appointment.service_charge).toFixed(2)}</td>
                <td className="actions-cell">
                  <button
                    className="btn btn-edit"
                    onClick={() => onEdit(appointment)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => onDelete(appointment.appointment_id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentList;