import Workout from "../models/WorkoutModel.js";

// GET all workouts for logged-in user
const getAllWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id });
    if (!workouts.length) {
      return res.status(404).json({ message: "No workouts found for this user" });
    }
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single workout by ID
const getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout) return res.status(404).json({ message: "Workout not found" });
    res.json(workout);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE a new workout
const createWorkout = async (req, res) => {
  const { exercise, sets, reps, weight } = req.body;
  const volume = sets * reps * weight;

  const newWorkout = new Workout({
    exercise,
    sets,
    reps,
    weight,
    volume,
    user: req.user._id,
  });

  try {
    const savedWorkout = await newWorkout.save();
    res.status(201).json(savedWorkout);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE existing workout
const updateWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) return res.status(404).json({ message: "Workout not found" });

    // Ensure the workout belongs to the logged-in user
    if (workout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized to update this workout" });
    }

    // Perform the update
    Object.assign(workout, req.body);
    const updatedWorkout = await workout.save();
    res.json(updatedWorkout);
  } catch (error) {
    res.status(500).json({ message: "Error updating workout" });
  }
};

// DELETE workout
const deleteWorkout = async (req, res) => {
  try {
    const deletedWorkout = await Workout.findByIdAndDelete(req.params.id);
    if (!deletedWorkout) return res.status(404).json({ message: "Workout not found" });
    res.json({ message: "Workout deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export { getAllWorkouts, getWorkoutById, createWorkout, updateWorkout, deleteWorkout };
