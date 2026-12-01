// Get the mongoose object
import mongoose from 'mongoose';
import 'dotenv/config';

const EXERCISE_DB_NAME = 'exercises_db';
const EXERCISE_COLLECTION = 'exercises';
const EXERCISE_CLASS = 'Exercise';

let connection = undefined;

// Define schema for exercises
const exerciseSchema = mongoose.Schema({
    name: {type: String, required: true},
    reps: {type: Number, required: true},
    weight: {type: Number, required: true},
    unit: {type: String, required: true},
    date: {type: Date, required: true, default: Date.now}
}, {collection: EXERCISE_COLLECTION});

const Exercise = mongoose.model(EXERCISE_CLASS, exerciseSchema); 



/**
 * This function connects to the MongoDB server.
 */
async function connect(){
    try{
        await mongoose.connect(process.env.MONGODB_CONNECT_STRING, {
            dbName: EXERCISE_DB_NAME
        });
        connection = mongoose.connection;
        console.log("Successfully connected to MongoDB using Mongoose!");
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`);
    }
}

// Create a new exercise
 async function createExercise(exerciseData){
    const exercise = new Exercise(exerciseData);
    return await exercise.save();                                                               // Save document and return saved exercise
 }

 // Find all exercises
 async function findExercises() {
    const query = Exercise.find();
    return await query.exec();
 }


 // Find one exercise by its id
async function findExerciseById(_id){
    return await Exercise.findById(_id);
}

// Find exercise by ID and update it
async function updateExerciseById(_id, updates) {
    const updatedExercise= await Exercise.findByIdAndUpdate(_id, updates, { new: true});             // return updated document
    return updatedExercise;
}


// Delete exercise with specific ID
async function deleteExerciseById(_id) {
    const result = await Exercise.deleteOne({_id: _id});
    return result.deletedCount;
}

export { connect, createExercise, findExercises, findExerciseById, updateExerciseById, deleteExerciseById };
