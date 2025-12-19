import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../Styles/HealthRecords.css';

const HealthRecords = () => {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [healthRecords, setHealthRecords] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRecord, setNewRecord] = useState({
    date: '',
    type: '',
    description: '',
    veterinarian: '',
    status: 'pending'
  });

  useEffect(() => {
    loadPetData();
  }, [id]);

  const loadPetData = async () => {
    try {
      // Load from API
      const response = await fetch(`http://localhost:5000/api/v1/pets/records/all`);
      const result = await response.json();
      
      if (result.status === 'Success') {
        const foundPet = result.records.find(p => p.petId === id);
        if (foundPet) {
          setPet(foundPet);
          setHealthRecords(foundPet.healthRecords || []);
        }
      }
    } catch (error) {
      console.error('Error loading pet data:', error);
    }
  };

  const addHealthRecord = () => {
    if (!newRecord.date || !newRecord.type || !newRecord.description) {
      alert('Please fill all required fields');
      return;
    }

    const record = {
      ...newRecord,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };

    const updatedRecords = [...healthRecords, record].sort((a, b) => {

      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      const now = new Date();
      
      if (dateA >= now && dateB >= now) {
        return dateA - dateB;
      }

      if (dateA < now && dateB < now) {
        return dateB - dateA;
      }

      return dateA >= now ? -1 : 1;
    });
    setHealthRecords(updatedRecords);

    const pets = JSON.parse(localStorage.getItem('pets')) || [];
    const updatedPets = pets.map(p => 
      p.id === parseInt(id) ? { ...p, healthRecords: updatedRecords } : p
    );
    localStorage.setItem('pets', JSON.stringify(updatedPets));

    setNewRecord({ date: '', type: '', description: '', veterinarian: '', status: 'pending' });
    setShowAddForm(false);
    alert('Health record added successfully!');
  };

  const markAsDone = (recordId) => {
    const updatedRecords = healthRecords.map(record =>
      record.id === recordId ? { ...record, status: 'completed' } : record
    );
    setHealthRecords(updatedRecords);
    
    // Update localStorage
    const pets = JSON.parse(localStorage.getItem('pets')) || [];
    const updatedPets = pets.map(p => 
      p.id === parseInt(id) ? { ...p, healthRecords: updatedRecords } : p
    );
    localStorage.setItem('pets', JSON.stringify(updatedPets));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#27ae60';
      case 'pending': return '#f39c12';
      case 'overdue': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const isOverdue = (date) => {
    return new Date(date) < new Date() && new Date(date).toDateString() !== new Date().toDateString();
  };

  if (!pet) {
    return <div className="loading">Loading pet data...</div>;
  }

  return (
    <div className="healthRecordsPage">
      <div className="pageHeader">
        <Link to="/my-pets" className="backBtn">← Back to My Pets</Link>
        <h1>  Health Records - {pet.name}</h1>
      </div>

      <div className="recordsContainer">
        <div className="recordsHeader">
          <h2>Health Records ({healthRecords.length})</h2>
          <button 
            className="addRecordBtn" 
            onClick={() => setShowAddForm(!showAddForm)}
          >
            + Add Record
          </button>
        </div>

        {showAddForm && (
          <div className="addRecordForm">
            <h3>Add New Health Record</h3>
            <div className="formGrid">
              <input
                type="date"
                value={newRecord.date}
                onChange={(e) => setNewRecord({...newRecord, date: e.target.value})}
                placeholder="Date"
              />
              <select
                value={newRecord.type}
                onChange={(e) => setNewRecord({...newRecord, type: e.target.value})}
              >
                <option value="">Select Type</option>
                <option value="Vaccination">Vaccination</option>
                <option value="Checkup">Regular Checkup</option>
                <option value="Treatment">Treatment</option>
                <option value="Surgery">Surgery</option>
                <option value="Dental">Dental Care</option>
                <option value="Emergency">Emergency</option>
              </select>
              <input
                type="text"
                value={newRecord.veterinarian}
                onChange={(e) => setNewRecord({...newRecord, veterinarian: e.target.value})}
                placeholder="Veterinarian Name"
              />
              <select
                value={newRecord.status}
                onChange={(e) => setNewRecord({...newRecord, status: e.target.value})}
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <textarea
              value={newRecord.description}
              onChange={(e) => setNewRecord({...newRecord, description: e.target.value})}
              placeholder="Description/Notes"
              rows="3"
            />
            <div className="formActions">
              <button onClick={addHealthRecord} className="saveBtn">Save Record</button>
              <button onClick={() => setShowAddForm(false)} className="cancelBtn">Cancel</button>
            </div>
          </div>
        )}

        <div className="recordsTable">
          {healthRecords.filter(record => record.status !== 'completed').length === 0 ? (
            <div className="noRecords">
              <p>No pending health records. Add a new record or all tasks are completed!</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Veterinarian</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {healthRecords
                  .filter(record => record.status !== 'completed')
                  .map(record => {
                    const recordStatus = isOverdue(record.date) && record.status === 'pending' ? 'overdue' : record.status;
                    return (
                      <tr key={record.id} className={`record-${recordStatus}`}>
                        <td>
                          <div className="dateCell">
                            <div className="date">{new Date(record.date).toLocaleDateString()}</div>
                            {new Date(record.date) <= new Date() && record.status === 'pending' && (
                              <span className="urgentBadge">URGENT</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <span className={`typeTag ${record.type.toLowerCase()}`}>
                            {record.type}
                          </span>
                        </td>
                        <td>{record.description}</td>
                        <td>{record.veterinarian || 'Not specified'}</td>
                        <td>
                          <span 
                            className="statusBadge" 
                            style={{ backgroundColor: getStatusColor(recordStatus) }}
                          >
                            {recordStatus.charAt(0).toUpperCase() + recordStatus.slice(1)}
                          </span>
                        </td>
                        <td>
                          <button 
                            className="doneBtn"
                            onClick={() => markAsDone(record.id)}
                          >
                            ✓ Done
                          </button>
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

export default HealthRecords;