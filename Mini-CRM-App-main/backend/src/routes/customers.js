const express = require('express');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { createCustomer, listCustomers, getCustomer, updateCustomer, deleteCustomer } = require('../controllers/customerController');

const router = express.Router();

router.use(auth);

router.post('/', createCustomer);
router.get('/', listCustomers);
router.get('/:id', getCustomer);
// Admin-only for updates and deletes
router.put('/:id', requireRole('admin'), updateCustomer);
router.delete('/:id', requireRole('admin'), deleteCustomer);

module.exports = router;

