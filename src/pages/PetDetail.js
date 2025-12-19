import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../Styles/PetDetail.css';

const PetDetail = () => {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [newAppointment, setNewAppointment] = useState({ date: '', type: '', notes: '' });
  const [newHealthRecord, setNewHealthRecord] = useState({ date: '', type: '', notes: '', weight: '' });

  useEffect(() => {
    const pets = JSON.parse(localStorage.getItem('pets')) || [];
    const foundPet = pets.find(p => p.id.toString() === id);
    setPet(foundPet);
  }, [id]);

  const updatePet = (updatedPet) => {
    const pets = JSON.parse(localStorage.getItem('pets')) || [];
    const updatedPets = pets.map(p => p.id.toString() === id ? updatedPet : p);
    localStorage.setItem('pets', JSON.stringify(updatedPets));
    setPet(updatedPet);
  };

  const addAppointment = () => {
    if (!newAppointment.date || !newAppointment.type) return;
    
    const appointment = {
      id: Date.now(),
      ...newAppointment,
      createdAt: new Date().toISOString()
    };
    
    const updatedPet = {
      ...pet,
      appointments: [...(pet.appointments || []), appointment]
    };
    
    updatePet(updatedPet);
    setNewAppointment({ date: '', type: '', notes: '' });
  };

  const addHealthRecord = () => {
    if (!newHealthRecord.date || !newHealthRecord.type) return;
    
    const record = {
      id: Date.now(),
      ...newHealthRecord,
      createdAt: new Date().toISOString()
    };
    
    const updatedPet = {
      ...pet,
      healthRecords: [...(pet.healthRecords || []), record]
    };
    
    updatePet(updatedPet);
    setNewHealthRecord({ date: '', type: '', notes: '', weight: '' });
  };

  const updateFeeding = (field, value) => {
    const updatedPet = { ...pet, [field]: value };
    updatePet(updatedPet);
  };

  if (!pet) {
    return (
      <div className="petDetailPage">
        <h1>Pet not found</h1>
        <Link to="/my-pets">← Back to My Pets</Link>
      </div>
    );
  }

  return (
    <div className="petDetailPage">
      <div className="petHeader">
        <Link to="/my-pets" className="backLink">← Back to My Pets</Link>
        <div className="petInfo">
          <div className="petIcon">{pet.type === 'Dog' ? '🐕' : pet.type === 'Cat' ? '🐈' : pet.type === 'Horse' ? '🐴' : '🐦'}</div>
          <div>
            <h1>{pet.name}</h1>
            <p>{pet.type} • {pet.breed} • {pet.age} years old</p>
          </div>
        </div>
      </div>

      <div className="petSections">
        {/* Feeding Schedule */}
        <div className="section">
          <h2>🍽️ Feeding Schedule</h2>
          <div className="feedingControls">
            <div className="feedingItem">
              <label>Last Fed:</label>
              <input 
                type="datetime-local" 
                value={pet.lastFed || ''} 
                onChange={(e) => updateFeeding('lastFed', e.target.value)}
              />
            </div>
            <div className="feedingItem">
              <label>Next Feeding:</label>
              <input 
                type="datetime-local" 
                value={pet.nextFeeding || ''} 
                onChange={(e) => updateFeeding('nextFeeding', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Health Records */}
        <div className="section">
          <h2>🏥 Health Records</h2>
          <div className="addRecord">
            <input 
              type="date" 
              placeholder="Date" 
              value={newHealthRecord.date}
              onChange={(e) => setNewHealthRecord({...newHealthRecord, date: e.target.value})}
            />
            <select 
              value={newHealthRecord.type}
              onChange={(e) => setNewHealthRecord({...newHealthRecord, type: e.target.value})}
            >
              <option value="">Select Type</option>
              <option value="Vaccination">Vaccination</option>
              <option value="Checkup">Checkup</option>
              <option value="Treatment">Treatment</option>
              <option value="Surgery">Surgery</option>
            </select>
            <input 
              type="number" 
              placeholder="Weight (kg)" 
              value={newHealthRecord.weight}
              onChange={(e) => setNewHealthRecord({...newHealthRecord, weight: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Notes" 
              value={newHealthRecord.notes}
              onChange={(e) => setNewHealthRecord({...newHealthRecord, notes: e.target.value})}
            />
            <button onClick={addHealthRecord}>Add Record</button>
          </div>
          <div className="records">
            {(pet.healthRecords || []).map(record => (
              <div key={record.id} className="record">
                <strong>{record.type}</strong> - {record.date}
                {record.weight && <span> | Weight: {record.weight}kg</span>}
                {record.notes && <p>{record.notes}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Appointments */}
        <div className="section">
          <h2>📅 Appointments</h2>
          <div className="addRecord">
            <input 
              type="datetime-local" 
              value={newAppointment.date}
              onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
            />
            <select 
              value={newAppointment.type}
              onChange={(e) => setNewAppointment({...newAppointment, type: e.target.value})}
            >
              <option value="">Select Type</option>
              <option value="Vet Visit">Vet Visit</option>
              <option value="Grooming">Grooming</option>
              <option value="Vaccination">Vaccination</option>
              <option value="Training">Training</option>
            </select>
            <input 
              type="text" 
              placeholder="Notes" 
              value={newAppointment.notes}
              onChange={(e) => setNewAppointment({...newAppointment, notes: e.target.value})}
            />
            <button onClick={addAppointment}>Schedule</button>
          </div>
          <div className="records">
            {(pet.appointments || []).map(appointment => (
              <div key={appointment.id} className="record">
                <strong>{appointment.type}</strong> - {new Date(appointment.date).toLocaleString()}
                {appointment.notes && <p>{appointment.notes}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetDetail;