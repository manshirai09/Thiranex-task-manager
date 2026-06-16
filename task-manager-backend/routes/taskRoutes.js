// const express = require("express");
// const router = express.Router();

// const { createTask } = require("../controllers/taskController");

// const { protect } = require("../middleware/authMiddleware");

// router.post("/", protect, createTask);

// module.exports = router;

// const {
//   createTask,
//   getTasks,
// } = require("../controllers/taskController");

// router.get("/", protect, getTasks);

const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createTask);
router.get("/", protect, getTasks);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

module.exports = router;

