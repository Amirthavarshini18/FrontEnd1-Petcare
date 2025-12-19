import "../Styles/PetForm.css";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const PetForm = () => {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        reset,
        setValue
    } = useForm();

    const onSubmitHandle = async (fdata) => {
        console.log('🚀 Form submitted with data:', fdata);
        
        try {

            const petData = {
                ...fdata,
                petId: fdata.id || Date.now().toString(),
            };
            delete petData.id; 
            
            console.log('📤 Sending to API:', petData);
            
            const response = await fetch('http://localhost:5000/api/v1/pets/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(petData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                console.log('✅ Pet saved to database:', result.pet);
                
                const existingPets = JSON.parse(localStorage.getItem('pets')) || [];
                const newPet = {
                    ...result.pet,
                    id: Date.now(),
                    healthRecords: [],
                    appointments: []
                };
                existingPets.push(newPet);
                localStorage.setItem('pets', JSON.stringify(existingPets));
                
                alert('Pet added successfully!');
                reset();
                navigate('/my-pets');
            } else {
                console.error(' Error saving pet:', result.message);
                alert(`Error: ${result.message}`);
            }
        } catch (error) {
            console.error(' Network error:', error);
            alert(`Failed to save pet: ${error.message}`);
        }
    };

    const handleImageUpload = () => {
        alert("Image uploaded successfully");
    };

    const loadSample = async () => {
        try {
            const response = await fetch('/samplePetData.json');
            const petsArray = await response.json();
            const randomPet = petsArray[Math.floor(Math.random() * petsArray.length)];
            
            setValue('name', randomPet.name);
            setValue('type', randomPet.type);
            setValue('age', randomPet.age);
            setValue('breed', randomPet.breed);
            setValue('lastFed', randomPet.lastFed);
            setValue('nextFeeding', randomPet.nextFeeding);
        } catch (error) {
            console.error('Error loading sample data:', error);
            alert('Error loading sample data');
        }
    };

    return (
        <div className="Forms">
            <h1>Register Your Pet</h1>
            <p className="formSubtitle">Add your pet to start managing their care schedule and health records</p>
            
            <button type="button" onClick={loadSample} className="sampleBtn">
                Load Sample Data
            </button>

            <form onSubmit={handleSubmit(onSubmitHandle)}>
                <label>Pet Id:</label>
                <input {...register("id")} type="text" placeholder="Leave empty for auto-generation" defaultValue={Date.now().toString()} />

                <label>Pet Name:</label>
                <input {...register("name")} type="text" />

                <label>Pet Type:</label>
                <select {...register("type")} required>
                    <option value="">Select pet type</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Horse">Horse</option>
                    <option value="Bird">Bird</option>
                </select>

                <label>Age:</label>
                <input {...register("age")} type="number" />

                <label>Breed:</label>
                <input {...register("breed")} type="text" />

                <label>Last Fed (Time):</label>
                <input {...register("lastFed")} type="datetime-local" />

                <label>Next Feed (Time):</label>
                <input {...register("nextFeeding")} type="datetime-local" />

                <label>Image:</label>
                <input {...register("image")} type="file" />

                <button type="button" onClick={handleImageUpload}>
                    Upload Image
                </button>

                <button type="submit">
                    Save
                </button>
            </form>
        </div>
    );
};

export default PetForm;