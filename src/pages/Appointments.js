import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../Styles/Appointments.css';

const Appointments = () => {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAppointment, setNewAppointment] = useState({
    date: '',
    time: '',
    type: '',
    veterinarian: '',
    location: '',
    notes: '',
    status: 'scheduled'
  });

  useEffect(() => {
    loadPetData();
  }, [id]);

  const loadPetData = async () => {
    try {
      // Load from localStorage for now
      const pets = JSON.parse(localStorage.getItem('pets')) || [];
      const foundPet = pets.find(p => p.id === parseInt(id));
      
      if (foundPet) {
        setPet(foundPet);
        setAppointments(foundPet.appointments || []);
      }
    } catch (error) {
      console.error('Error loading pet data:', error);
    }
  };

  const addAppointment = () => {
    if (!newAppointment.date || !newAppointment.time || !newAppointment.type) {
      alert('Please fill all required fields');
      return;
    }

    const appointment = {
      ...newAppointment,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      datetime: `${newAppointment.date}T${newAppointment.time}`
    };

    const updatedAppointments = [...appointments, appointment]
      .sort((a, b) => {
        
        const dateA = new Date(a.datetime);
        const dateB = new Date(b.datetime);
        const now = new Date();
        
        if (dateA >= now && dateB >= now) {
          return dateA - dateB;
        }

        if (dateA < now && dateB < now) {
          return dateB - dateA;
        }

        return dateA >= now ? -1 : 1;
      });
    
    setAppointments(updatedAppointments);
    
    // Save to localStorage
    const pets = JSON.parse(localStorage.getItem('pets')) || [];
    const updatedPets = pets.map(p => 
      p.id === parseInt(id) ? { ...p, appointments: updatedAppointments } : p
    );
    localStorage.setItem('pets', JSON.stringify(updatedPets));

    setNewAppointment({
      date: '', time: '', type: '', veterinarian: '', location: '', notes: '', status: 'scheduled'
    });
    setShowAddForm(false);
    alert('Appointment scheduled successfully!');
  };

  const markAsDone = (appointmentId) => {
    const updatedAppointments = appointments.map(appointment =>
      appointment.id === appointmentId ? { ...appointment, status: 'completed' } : appointment
    );
    setAppointments(updatedAppointments);
    
    // Update localStorage
    const pets = JSON.parse(localStorage.getItem('pets')) || [];
    const updatedPets = pets.map(p => 
      p.id === parseInt(id) ? { ...p, appointments: updatedAppointments } : p
    );
    localStorage.setItem('pets', JSON.stringify(updatedPets));
  };

  const cancelAppointment = (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      const updatedAppointments = appointments.map(appointment =>
        appointment.id === appointmentId ? { ...appointment, status: 'cancelled' } : appointment
      );
      setAppointments(updatedAppointments);
      
      // Update localStorage
      const pets = JSON.parse(localStorage.getItem('pets')) || [];
      const updatedPets = pets.map(p => 
        p.id === parseInt(id) ? { ...p, appointments: updatedAppointments } : p
      );
      localStorage.setItem('pets', JSON.stringify(updatedPets));
    }
  };

  const getStatusColor = (status, datetime) => {
    if (status === 'completed') return '#27ae60';
    if (status === 'cancelled') return '#95a5a6';
    if (new Date(datetime) < new Date()) return '#e74c3c'; 
    return '#3498db'; 
  };

  const getStatusText = (status, datetime) => {
    if (status === 'completed') return 'Completed';
    if (status === 'cancelled') return 'Cancelled';
    if (new Date(datetime) < new Date()) return 'Overdue';
    return 'Scheduled';
  };

  const isUpcoming = (datetime) => {
    const appointmentDate = new Date(datetime);
    const now = new Date();
    const timeDiff = appointmentDate.getTime() - now.getTime();
    return timeDiff > 0 && timeDiff <= 24 * 60 * 60 * 1000; // within 24 hours
  };

  if (!pet) {
    return <div className="loading">Loading pet data...</div>;
  }

  return (
    <div className="appointmentsPage">
      <div className="pageHeader">
        <Link to="/my-pets" className="backBtn">← Back to My Pets</Link>
        <h1>Appointments - {pet.name}</h1>
      </div>

      <div className="appointmentsContainer">
        <div className="appointmentsHeader">
          <h2>Scheduled Appointments ({appointments.length})</h2>
          <button 
            className="addAppointmentBtn" 
            onClick={() => setShowAddForm(!showAddForm)}
          >
            + Schedule Appointment
          </button>
        </div>

        {showAddForm && (
          <div className="addAppointmentForm">
            <h3>Schedule New Appointment</h3>
            <div className="formGrid">
              <input
                type="date"
                value={newAppointment.date}
                onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
                min={new Date().toISOString().split('T')[0]}
              />
              <input
                type="time"
                value={newAppointment.time}
                onChange={(e) => setNewAppointment({...newAppointment, time: e.target.value})}
              />
              <select
                value={newAppointment.type}
                onChange={(e) => setNewAppointment({...newAppointment, type: e.target.value})}
              >
                <option value="">Select Type</option>
                <option value="Vaccination">Vaccination</option>
                <option value="Checkup">Regular Checkup</option>
                <option value="Grooming">Grooming</option>
                <option value="Dental">Dental Care</option>
                <option value="Surgery">Surgery</option>
                <option value="Emergency">Emergency</option>
                <option value="Follow-up">Follow-up</option>
              </select>
              <input
                type="text"
                value={newAppointment.veterinarian}
                onChange={(e) => setNewAppointment({...newAppointment, veterinarian: e.target.value})}
                placeholder="Veterinarian Name"
              />
              <input
                type="text"
                value={newAppointment.location}
                onChange={(e) => setNewAppointment({...newAppointment, location: e.target.value})}
                placeholder="Clinic/Hospital Name"
              />
            </div>
            <textarea
              value={newAppointment.notes}
              onChange={(e) => setNewAppointment({...newAppointment, notes: e.target.value})}
              placeholder="Additional notes or instructions"
              rows="3"
            />
            <div className="formActions">
              <button onClick={addAppointment} className="saveBtn">Schedule</button>
              <button onClick={() => setShowAddForm(false)} className="cancelBtn">Cancel</button>
            </div>
          </div>
        )}

        <div className="appointmentsTable">
          {appointments.filter(apt => apt.status === 'scheduled').length === 0 ? (
            <div className="noAppointments">
              <p>No pending appointments. Schedule a new one or all appointments are completed!</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Type</th>
                  <th>Veterinarian</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments
                  .filter(appointment => appointment.status === 'scheduled')
                  .map(appointment => {
                    const status = getStatusText(appointment.status, appointment.datetime);
                    const isOverdueAppointment = new Date(appointment.datetime) < new Date();
                    return (
                      <tr 
                        key={appointment.id} 
                        className={`appointment-${appointment.status} ${isUpcoming(appointment.datetime) ? 'upcoming' : ''} ${isOverdueAppointment ? 'overdue' : ''}`}
                      >
                        <td>
                          <div className="datetime">
                            <div className="date">{new Date(appointment.datetime).toLocaleDateString()}</div>
                            <div className="time">{new Date(appointment.datetime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                          </div>
                          {isUpcoming(appointment.datetime) && <span className="upcomingBadge">Soon!</span>}
                          {isOverdueAppointment && <span className="overdueAppointmentBadge">OVERDUE</span>}
                        </td>
                        <td>
                          <span className={`typeTag ${appointment.type.toLowerCase()}`}>
                            {appointment.type}
                          </span>
                        </td>
                        <td>{appointment.veterinarian || 'Not specified'}</td>
                        <td>{appointment.location || 'Not specified'}</td>
                        <td>
                          <span 
                            className="statusBadge" 
                            style={{ backgroundColor: getStatusColor(appointment.status, appointment.datetime) }}
                          >
                            {status}
                          </span>
                        </td>
                        <td>
                          <div className="actionButtons">
                            <button 
                              className="doneBtn"
                              onClick={() => markAsDone(appointment.id)}
                            >
                              ✓ Done
                            </button>
                            <button 
                              className="cancelAppointmentBtn"
                              onClick={() => cancelAppointment(appointment.id)}
                            >
                              ✕ Cancel
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointments;