import { useState } from 'react';
import {useNavigate} from 'react-router-dom'

export const CreatePage = () => {

    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('lbs');
    const [date, setDate] = useState('');

    const navigate = useNavigate();

    const addExercise = async (e) => {
        e.preventDefault()

        const newExercise = {name, reps, weight, unit, date};
        const response = await fetch(
            '/exercises', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify(newExercise)
            }
        );
        if(response.status === 201){
            alert("Successfully added the exercise.")
        } else {
            alert("Failed to add exercise, status code = " + response.status)
        }
        navigate('/')
    };

    return (
        <>
            <h2>Create Exercise</h2>
            <p>Add a completed exercise.</p>

            <form onSubmit={addExercise}>
                <p>
                    <label htmlFor='name'>Exercise Name</label>
                    <input
                        id='name'
                        type='text'
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                </p>

                <p>
                    <label htmlFor='reps'>Reps or Distance</label>
                    <input
                        id='reps'
                        type='number'
                        value={reps}
                        onChange={e => setReps(e.target.valueAsNumber)}
                        required
                    />
                </p>

                <p>
                    <label htmlFor='weight'>Weight</label>
                    <input
                        id='weight'
                        type='number'
                        value={weight}
                        onChange={e => setWeight(e.target.valueAsNumber)}
                        required
                    />
                </p>

                <p>
                    <label htmlFor='unit'>Unit</label>
                    <select
                        id='unit'
                        value={unit}
                        onChange={e => setUnit(e.target.value)}
                        required
                    >
                        <option value='lbs'>lbs</option>
                        <option value='kgs'>kgs</option>
                        <option value='miles'>miles</option>
                    </select>
                </p>

                <p>
                    <label htmlFor='date'>Date</label>
                    <input
                        id='date'
                        type='date'
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        required
                    />
                </p>

                <button type='submit'>Add Exercise</button>
            </form>
        </>
    );
};

export default CreatePage;