const express = require('express');
const router = express.Router();

// Sample tasks data (will be replaced with database queries)
let tasks = [
  {
    id: 1,
    title: 'متابعة المتبرعين الجدد',
    description: 'مراجعة قائمة المتبرعين الجدد وإرسال رسائل ترحيب',
    assigned_to: 1,
    status: 'pending',
    due_date: '2024-09-25',
    created_at: '2024-09-24T10:00:00Z'
  },
  {
    id: 2,
    title: 'إعداد تقرير شهري',
    description: 'إعداد التقرير الشهري للتبرعات والأنشطة',
    assigned_to: 1,
    status: 'in_progress',
    due_date: '2024-09-30',
    created_at: '2024-09-24T10:00:00Z'
  }
];

// Sample users for assignment
let users = [
  { id: 1, username: 'admin', name: 'مدير النظام' },
  { id: 2, username: 'employee1', name: 'أحمد محمد' },
  { id: 3, username: 'employee2', name: 'فاطمة علي' }
];

// Get all tasks
router.get('/', (req, res) => {
  res.json(tasks);
});

// Get task by ID
router.get('/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

// Create new task
router.post('/', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    ...req.body,
    created_at: new Date().toISOString()
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update task
router.put('/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (taskIndex === -1) return res.status(404).json({ message: 'Task not found' });
  
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...req.body
  };
  res.json(tasks[taskIndex]);
});

// Delete task
router.delete('/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (taskIndex === -1) return res.status(404).json({ message: 'Task not found' });
  
  const deletedTask = tasks.splice(taskIndex, 1);
  res.json(deletedTask[0]);
});

// Get tasks by user
router.get('/user/:userId', (req, res) => {
  const userTasks = tasks.filter(t => t.assigned_to === parseInt(req.params.userId));
  res.json(userTasks);
});

// Get users for assignment
router.get('/users/list', (req, res) => {
  res.json(users);
});

module.exports = router;
