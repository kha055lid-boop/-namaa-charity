import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Card, CardContent, Chip, Grid,
  Select, MenuItem, FormControl, InputLabel, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, Alert
} from '@mui/material';
import { Add, CheckCircle, Schedule, Cancel } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const TaskList = () => {
  const { t } = useTranslation();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get('/api/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/tasks/users/list');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await axios.put(`/api/tasks/${taskId}`, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleAddTask = () => {
    setSelectedTask({
      title: '',
      description: '',
      assigned_to: '',
      status: 'pending',
      due_date: ''
    });
    setIsEditing(false);
    setTaskDialogOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setIsEditing(true);
    setTaskDialogOpen(true);
  };

  const handleSaveTask = async () => {
    setLoading(true);
    setError('');

    try {
      if (isEditing) {
        await axios.put(`/api/tasks/${selectedTask.id}`, selectedTask);
      } else {
        await axios.post('/api/tasks', selectedTask);
      }
      fetchTasks();
      setTaskDialogOpen(false);
      setSelectedTask(null);
    } catch (error) {
      setError('فشل في حفظ المهمة. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('هل أنت متأكد من حذف هذه المهمة؟')) {
      try {
        await axios.delete(`/api/tasks/${taskId}`);
        fetchTasks();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in_progress': return 'primary';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle />;
      case 'in_progress': return <Schedule />;
      case 'pending': return <Cancel />;
      default: return null;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed': return 'مكتملة';
      case 'in_progress': return 'قيد التنفيذ';
      case 'pending': return 'معلقة';
      default: return status;
    }
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        إدارة المهام
      </Typography>
      <Button
        variant="contained"
        color="primary"
        startIcon={<Add />}
        onClick={handleAddTask}
        sx={{ mb: 3 }}
      >
        إضافة مهمة جديدة
      </Button>

      <Grid container spacing={3}>
        {tasks.map((task) => (
          <Grid item xs={12} md={6} lg={4} key={task.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {task.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {task.description}
                </Typography>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Chip
                    icon={getStatusIcon(task.status)}
                    label={getStatusLabel(task.status)}
                    color={getStatusColor(task.status)}
                    size="small"
                  />
                  <Typography variant="caption" color="text.secondary">
                    {new Date(task.due_date).toLocaleDateString('ar-SA')}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => handleEditTask(task)}
                  >
                    تعديل
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    variant="outlined"
                    onClick={() => handleDeleteTask(task.id)}
                  >
                    حذف
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={taskDialogOpen} onClose={() => setTaskDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {isEditing ? 'تعديل المهمة' : 'إضافة مهمة جديدة'}
        </DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <TextField
            fullWidth
            label="عنوان المهمة"
            value={selectedTask?.title || ''}
            onChange={(e) => setSelectedTask({ ...selectedTask, title: e.target.value })}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="وصف المهمة"
            value={selectedTask?.description || ''}
            onChange={(e) => setSelectedTask({ ...selectedTask, description: e.target.value })}
            sx={{ mb: 2 }}
          />

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>المخصص لها</InputLabel>
            <Select
              value={selectedTask?.assigned_to || ''}
              onChange={(e) => setSelectedTask({ ...selectedTask, assigned_to: e.target.value })}
              label="المخصص لها"
            >
              {users.map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>الحالة</InputLabel>
            <Select
              value={selectedTask?.status || 'pending'}
              onChange={(e) => setSelectedTask({ ...selectedTask, status: e.target.value })}
              label="الحالة"
            >
              <MenuItem value="pending">معلقة</MenuItem>
              <MenuItem value="in_progress">قيد التنفيذ</MenuItem>
              <MenuItem value="completed">مكتملة</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            type="date"
            label="تاريخ الاستحقاق"
            value={selectedTask?.due_date || ''}
            onChange={(e) => setSelectedTask({ ...selectedTask, due_date: e.target.value })}
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTaskDialogOpen(false)} disabled={loading}>
            إلغاء
          </Button>
          <Button
            onClick={handleSaveTask}
            variant="contained"
            color="primary"
            disabled={loading}
          >
            {loading ? 'جاري الحفظ...' : 'حفظ'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TaskList;
