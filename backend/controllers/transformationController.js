import Progress from "../models/TransformationModel.js";
import multer from "multer";

// Multer setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ADD PROGRESS
const addProgress = [
  upload.single("image"), // frontend field name MUST be "image"
  async (req, res) => {
    try {
      console.log("Body:", req.body);
      console.log("File:", req.file);

      const { weight, biceps, chest, waist, date } = req.body;

      if (!weight) {
        return res.status(400).json({ message: "Weight is required" });
      }

      if (!req.file) {
        return res.status(400).json({ message: "Image file is required" });
      }

      const image = req.file.buffer.toString("base64");

      const savedProgress = await Progress.create({
        weight,
        biceps,
        chest,
        waist,
        date,
        image,
        imageType: req.file.mimetype,
        user: req.user._id,
      });

      res.status(201).json(savedProgress);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
];

// GET PROGRESS
const getProgress = async (req, res) => {
  try {
    const progressEntries = await Progress.find({ user: req.user._id });
    res.status(200).json(progressEntries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE PROGRESS
const deleteProgress = async (req, res) => {
  try {
    const deleted = await Progress.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Progress not found" });
    }
    res.json({ message: "Progress deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export { addProgress, getProgress, deleteProgress };
