const express = require('express');
const router = express.Router();
const {
    addTask, getTasks, getTaskbyId, changestatus, deleteTask
} = require('./task');

router.post('/createTasks', addTask);
router.get('/getTasks', getTasks);
router.get('/getTaskbyId/:id', getTaskbyId);
router.put('/changestatus/:id', changestatus);
router.delete('/deleteTask/:id', deleteTask);
module.exports = router;
