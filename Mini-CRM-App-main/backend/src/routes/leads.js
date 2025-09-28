const express = require('express');
const auth = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { createLead, listLeads, getLead, updateLead, deleteLead } = require('../controllers/leadController');

const router = express.Router({ mergeParams: true });

router.use(auth);

// Nested under /api/customers/:customerId/leads in customers router or can be used standalone
router.post('/:customerId/leads', createLead);
router.get('/:customerId/leads', listLeads);
router.get('/lead/:leadId', getLead);
// Admin-only for updates and deletes
router.put('/lead/:leadId', requireRole('admin'), updateLead);
router.delete('/lead/:leadId', requireRole('admin'), deleteLead);

module.exports = router;

