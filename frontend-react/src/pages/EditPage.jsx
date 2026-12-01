import { useState } from 'react';
import {useNavigate} from 'react-router-dom'

export const EditPage = ({exerciseToEdit}) => {

    const [name, setName] = useState(exerciseToEdit.name);
    const [reps, setReps] = useState(exerciseToEdit.reps);
    const [weight, setWeight] = useState(exerciseToEdit.weight);
    const [unit, setUnit] = useState(exerciseToEdit.unit);
    const [date, setDate] = useState(exerciseToEdit.date?.split('T')[0]);

    const navigate = useNavigate();

    const editExercise = async (e) => {
        e.preventDefault()

        const editedExercise = {name, reps, weight, unit, date};

        const response = await fetch(
            `/exercises/${exerciseToEdit._id}`, {
                method: 'PUT',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify(editedExercise)
            }
        );
        if(response.status === 200){
            alert("Successfully edited the exercise.")
        } else {
            alert("Failed to edit exercise, status code = " + response.status)
        }
        navigate('/')
    };

    return (
        <>
            <h2>Edit Exercise</h2>
            <p>Update the selected exercise</p>
            
            <form onSubmit={editExercise}>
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

                <button type='submit'>Save Exercise</button>
            </form>
        </>
    );
};

export default EditPage;