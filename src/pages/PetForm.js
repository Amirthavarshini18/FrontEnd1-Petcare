import React, { useState } from "react";
import "../Styles/PetForm.css";

const PetForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        type: '',
        age: '',
        breed: '',
        lastFed: '',
        nextFeeding: '',
        image: null
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    const loadSample = async () => {
        try {
            const response = await fetch('/samplePetData.json');
            const petsArray = await response.json();
            const randomPet = petsArray[Math.floor(Math.random() * petsArray.length)];
            setFormData(randomPet);
        } catch (error) {
            console.error('Error loading sample data:', error);
            alert('Error loading sample data');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const petData = {
            ...formData,
            id: Date.now()
        };
        console.log('Sample JSON Output:', JSON.stringify(petData, null, 2));
        alert("Pet added successfully!");
        setFormData({
            name: '',
            type: '',
            age: '',
            breed: '',
            lastFed: '',
            nextFeeding: '',
            image: null
        });
    };

    return (
        <div className="petFormContainer">
            <h1>Add Pet Details</h1>
            
            <button type="button" onClick={loadSample} className="sampleBtn">
                Load Sample Data
            </button>
            
            <form onSubmit={handleSubmit} className="petForm">
                <label>Pet Name:</label>
                <input 
                    name="name" 
                    type="text" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                />

                <label>Pet Type:</label>
                <select 
                    name="type" 
                    value={formData.type}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Pet Type</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Horse">Horse</option>
                    <option value="Bird">Bird</option>
                </select>

                <label>Age:</label>
                <input 
                    name="age" 
                    type="number" 
                    value={formData.age}
                    onChange={handleChange}
                    required 
                />

                <label>Breed:</label>
                <input 
                    name="breed" 
                    type="text" 
                    value={formData.breed}
                    onChange={handleChange}
                    required 
                />

                <label>Last Fed (Time):</label>
                <input 
                    name="lastFed" 
                    type="datetime-local" 
                    value={formData.lastFed}
                    onChange={handleChange}
                />

                <label>Next Feed (Time):</label>
                <input 
                    name="nextFeeding" 
                    type="datetime-local" 
                    value={formData.nextFeeding}
                    onChange={handleChange}
                />

                <label>Pet Image:</label>
                <input 
                    name="image" 
                    type="file" 
                    accept="image/*"
                    onChange={handleChange}
                />

                <button type="submit" className="submitBtn">
                    Save Pet
                </button>
            </form>
        </div>
    );
};

export default PetForm;