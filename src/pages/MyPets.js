import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../Styles/MyPets.css';

const MyPets = () => {
  const [pets, setPets] = useState([]);
  const [editingPet, setEditingPet] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    loadPets();
  }, []);

  const loadPets = () => {
    const storedPets = JSON.parse(localStorage.getItem('pets')) || [];
    setPets(storedPets);
  };

  const deletePet = (petId) => {
    if (window.confirm('Are you sure you want to delete this pet?')) {
      const updatedPets = pets.filter(pet => pet.id !== petId);
      setPets(updatedPets);
      localStorage.setItem('pets', JSON.stringify(updatedPets));
      alert('Pet deleted successfully!');
    }
  };

  const startEdit = (pet) => {
    setEditingPet(pet.id);
    setEditForm(pet);
  };

  const saveEdit = () => {
    const updatedPets = pets.map(pet => 
      pet.id === editingPet ? editForm : pet
    );
    setPets(updatedPets);
    localStorage.setItem('pets', JSON.stringify(updatedPets));
    setEditingPet(null);
    setEditForm({});
    alert('Pet updated successfully!');
  };

  const cancelEdit = () => {
    setEditingPet(null);
    setEditForm({});
  };

  return (
    <div className="myPetsPage">
      <h1>My Pets Care Dashboard</h1>
      <p className="subtitle">Manage your pets' health and feeding schedules</p>
      
      {pets.length === 0 ? (
        <div className="noPets">
          <h2>No pets added yet</h2>
          <p>Add your first pet to start managing their care schedule</p>
          <Link to="/add-pet" className="addPetLink">Add Your First Pet</Link>
        </div>
      ) : (
        <div className="petsGrid">
          {pets.map(pet => (
            <div key={pet.id} className="petCard">
              {editingPet === pet.id ? (
                <div className="editForm">
                  <input 
                    value={editForm.name} 
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    placeholder="Pet Name"
                  />
                  <input 
                    value={editForm.breed} 
                    onChange={(e) => setEditForm({...editForm, breed: e.target.value})}
                    placeholder="Breed"
                  />
                  <input 
                    value={editForm.age} 
                    onChange={(e) => setEditForm({...editForm, age: e.target.value})}
                    placeholder="Age"
                  />
                  <div className="editButtons">
                    <button onClick={saveEdit} className="saveBtn">Save</button>
                    <button onClick={cancelEdit} className="cancelBtn">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="petIcon">
                    {pet.type === 'Dog' && <span className="dogIcon">🐶</span>}
                    {pet.type === 'Cat' && <span className="catIcon">🐱</span>}
                    {pet.type === 'Horse' && <span className="horseIcon">🐎</span>}
                    {pet.type === 'Bird' && <span className="birdIcon">🦅</span>}
                  </div>
                  <h3>{pet.name}</h3>
                  <p className="petType">{pet.type} • {pet.breed}</p>
                  <p className="petAge">Age: {pet.age} years</p>
                  <div className="feedingInfo">
                    <span>🍽️ Next Feed: {pet.nextFeeding ? new Date(pet.nextFeeding).toLocaleString() : 'Not set'}</span>
                  </div>
                  <div className="petActions">
                    <Link to={`/pet/${pet.id}`} className="viewBtn">👁️ View</Link>
                    <Link to={`/pet/${pet.id}/health`} className="healthBtn">🎥 Health</Link>
                    <Link to={`/pet/${pet.id}/appointments`} className="appointmentBtn">📅 Schedule</Link>
                    <button onClick={() => startEdit(pet)} className="editBtn">✏️ Edit</button>
                    <button onClick={() => deletePet(pet.id)} className="deleteBtn">🗑️ Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPets;
