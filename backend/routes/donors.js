const express = require('express');
const router = express.Router();

// Sample data for testing (will be replaced with database queries)
let donors = [
  {
    id: 1,
    name: 'أحمد محمد',
    phone: '0501234567',
    donation_type: 'تبرع شهري',
    amount: 500.00,
    start_date: '2024-01-01',
    end_date: '2024-12-31',
    remaining_days: 99,
    notes: 'متبرع منتظم'
  },
  {
    id: 2,
    name: 'فاطمة علي',
    phone: '0509876543',
    donation_type: 'تبرع لمرة واحدة',
    amount: 1000.00,
    start_date: '2024-09-01',
    end_date: '2024-09-30',
    remaining_days: 6,
    notes: 'تبرع لمشروع تعليمي'
  }
];

// Get all donors
router.get('/', (req, res) => {
  res.json(donors);
});

// Get donor by ID
router.get('/:id', (req, res) => {
  const donor = donors.find(d => d.id === parseInt(req.params.id));
  if (!donor) return res.status(404).json({ message: 'Donor not found' });
  res.json(donor);
});

// Add new donor
router.post('/', (req, res) => {
  const newDonor = {
    id: donors.length + 1,
    ...req.body,
    remaining_days: Math.ceil((new Date(req.body.end_date) - new Date(req.body.start_date)) / (1000 * 60 * 60 * 24))
  };
  donors.push(newDonor);
  res.status(201).json(newDonor);
});

// Update donor
router.put('/:id', (req, res) => {
  const donorIndex = donors.findIndex(d => d.id === parseInt(req.params.id));
  if (donorIndex === -1) return res.status(404).json({ message: 'Donor not found' });
  
  donors[donorIndex] = {
    ...donors[donorIndex],
    ...req.body,
    remaining_days: Math.ceil((new Date(req.body.end_date) - new Date(req.body.start_date)) / (1000 * 60 * 60 * 24))
  };
  res.json(donors[donorIndex]);
});

// Delete donor
router.delete('/:id', (req, res) => {
  const donorIndex = donors.findIndex(d => d.id === parseInt(req.params.id));
  if (donorIndex === -1) return res.status(404).json({ message: 'Donor not found' });
  
  const deletedDonor = donors.splice(donorIndex, 1);
  res.json(deletedDonor[0]);
});

module.exports = router;
