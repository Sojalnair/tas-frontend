import React, { useState, useEffect } from 'react';
import './AppointmentModal.css';

const AppointmentModal = ({ appointment, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    technician_name: '',
    customer_name: '',
    service_type: '',
    appointment_date: '',
    appointment_time: '',
    location: '',
    issue_description: '',
    status: 'Scheduled',
    service_charge: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (appointment) {
      setFormData({
        technician_name: appointment.technician_name || '',
        customer_name: appointment.customer_name || '',
        service_type: appointment.service_type || '',
        appointment_date: appointment.appointment_date || '',
        appointment_time: appointment.appointment_time || '',
        location: appointment.location || '',
        issue_description: appointment.issue_description || '',
        status: appointment.status || 'Scheduled',
        service_charge: appointment.service_charge || ''
      });
    }
  }, [appointment]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.technician_name.trim()) {
      newErrors.technician_name = 'Technician name is required';
    }
    if (!formData.customer_name.trim()) {
      newErrors.customer_name = 'Customer name is required';
    }
    if (!formData.service_type.trim()) {
      newErrors.service_type = 'Service type is required';
    }
    if (!formData.appointment_date) {
      newErrors.appointment_date = 'Appointment date is required';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(formData.appointment_date);
      if (selectedDate < today) {
        newErrors.appointment_date = 'Date cannot be in the past';
      }
    }
    if (!formData.appointment_time) {
      newErrors.appointment_time = 'Appointment time is required';
    }
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    if (!formData.service_charge) {
      newErrors.service_charge = 'Service charge is required';
    } else if (parseFloat(formData.service_charge) < 0) {
      newErrors.service_charge = 'Service charge must be non-negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{appointment ? 'Edit Appointment' : 'Add New Appointment'}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="appointment-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="technician_name">Technician Name *</label>
              <input
                type="text"
                id="technician_name"
                name="technician_name"
                value={formData.technician_name}
                onChange={handleChange}
                className={errors.technician_name ? 'error' : ''}
              />
              {errors.technician_name && (
                <span className="error-message">{errors.technician_name}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="customer_name">Customer Name *</label>
              <input
                type="text"
                id="customer_name"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                className={errors.customer_name ? 'error' : ''}
              />
              {errors.customer_name && (
                <span className="error-message">{errors.customer_name}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="service_type">Service Type *</label>
              <input
                type="text"
                id="service_type"
                name="service_type"
                value={formData.service_type}
                onChange={handleChange}
                className={errors.service_type ? 'error' : ''}
                placeholder="e.g., AC Repair, Plumbing"
              />
              {errors.service_type && (
                <span className="error-message">{errors.service_type}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="service_charge">Service Charge ($) *</label>
              <input
                type="number"
                id="service_charge"
                name="service_charge"
                value={formData.service_charge}
                onChange={handleChange}
                className={errors.service_charge ? 'error' : ''}
                min="0"
                step="0.01"
              />
              {errors.service_charge && (
                <span className="error-message">{errors.service_charge}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="appointment_date">Appointment Date *</label>
              <input
                type="date"
                id="appointment_date"
                name="appointment_date"
                value={formData.appointment_date}
                onChange={handleChange}
                className={errors.appointment_date ? 'error' : ''}
                min={getTodayDate()}
              />
              {errors.appointment_date && (
                <span className="error-message">{errors.appointment_date}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="appointment_time">Appointment Time *</label>
              <input
                type="time"
                id="appointment_time"
                name="appointment_time"
                value={formData.appointment_time}
                onChange={handleChange}
                className={errors.appointment_time ? 'error' : ''}
              />
              {errors.appointment_time && (
                <span className="error-message">{errors.appointment_time}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={errors.location ? 'error' : ''}
              placeholder="Enter service location"
            />
            {errors.location && (
              <span className="error-message">{errors.location}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="issue_description">Issue Description</label>
            <textarea
              id="issue_description"
              name="issue_description"
              value={formData.issue_description}
              onChange={handleChange}
              rows="3"
              placeholder="Describe the issue (optional)"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {appointment ? 'Update' : 'Create'} Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentModal;