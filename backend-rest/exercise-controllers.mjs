import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercise-models.mjs';

const app = express();
app.use(express.json());

const PORT = process.env.PORT;
const NOT_FOUND = {Error: "Not found"};
const INVALID_REQUEST = {Error: "Invalid request"};

function isValidExercise(exercise) {
    const validUnits = ['kgs', 'lbs', 'miles'];

    // Check that name exists, is a string, and not just blank spaces
    if (!exercise.name || typeof exercise.name !== 'string' || exercise.name.trim() === '') {   
        return false;
    }

    // Check that reps is a whole number and > 0
    if (!Number.isInteger(exercise.reps) || exercise.reps <= 0) {      
        return false;
    }

    // Check that weight is a whole number and at least 0
    if (!Number.isInteger(exercise.weight) || exercise.weight < 0) {    
        return false;
    }

    // Check that unit exists and is a string
    if (!exercise.unit || typeof exercise.unit !== 'string') {
        return false;
    }

    // Make sure unit is one of the allowed values
    if (!validUnits.includes(exercise.unit)) {
        return false;
    }

    // If date is provided, make sure it is valid
    if (exercise.date && Number.isNaN(Date.parse(exercise.date))) {    
        return false;
    }

    return true;
}

// Create a new exercise from the request body
app.post('/exercises', asyncHandler(async (req, res) => {
    if (!isValidExercise(req.body)) {
        res.status(400).json(INVALID_REQUEST);
        return;
    }

    const exercise = await exercises.createExercise(req.body);
    res.status(201).json(exercise);
}));

// Find all exercises
app.get('/exercises', asyncHandler(async (req, res) => {
    const exercisesFound = await exercises.findExercises();
    res.status(200).json(exercisesFound);
}));

// Look up one exercise by the ID in the URL
app.get('/exercises/:_id', asyncHandler(async (req, res) => {
    const exercise = await exercises.findExerciseById(req.params._id);

    if (exercise === null) {
        res.status(404).json(NOT_FOUND);
    } else {
        res.status(200).json(exercise);
    }
}));

// Update the exercise with the ID from URL using request body
app.put('/exercises/:_id', asyncHandler(async (req, res) => {
    if (!isValidExercise(req.body)) {
        res.status(400).json(INVALID_REQUEST);
        return;
    }

    const exercise = await exercises.updateExerciseById(req.params._id, req.body);

    if (exercise === null) {
        res.status(404).json(NOT_FOUND);
    } else {
        res.status(200).json(exercise);
    }
}));


// Delete the exercise with the ID from the URL
app.delete('/exercises/:_id', asyncHandler(async (req, res) => {
    const deletedCount = await exercises.deleteExerciseById(req.params._id);

    if (deletedCount === 0) {
        res.status(404).json(NOT_FOUND);
    } else {
        res.status(204).end();
    }
}));

app.listen(PORT, async () => {
    await exercises.connect();
    console.log(`Server listening on port ${PORT}...`);
});
