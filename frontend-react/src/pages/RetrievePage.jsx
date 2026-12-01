import ExerciseTable from '../components/ExerciseTable';
import { useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';

function RetrievePage({setExerciseToEdit}) {
    const [exercises, setExercises] = useState([]);
    const navigate = useNavigate();

    const loadExercises = async () => {
        const response = await fetch('/exercises')
        const data = await response.json();
        setExercises(data);
    }    

    useEffect( () => {
        loadExercises();
    }, []);

    const onDelete = async (_id) =>{
        const response = await fetch(
            `/exercises/${_id}`,
            {method: 'DELETE'}
        );
        if (response.status === 204){
            setExercises(exercises.filter(e => e._id !== _id))
        } else{
            alert(`Failed to delete exercise with _id = ${_id}, status code = ${response.status}`)
        }
    }

    const onEdit = (exercise) => {
        setExerciseToEdit(exercise);
        navigate('/edit')
    };

    return (
        <>
            <h2>Home</h2>
            <p>View, edit, and delete the exercises stored in the database.</p>
            <ExerciseTable exercises={exercises} onDelete={onDelete} onEdit={onEdit} />
        </>
    );
}

export default RetrievePage;