const Lead = require('../models/Lead');
const Customer = require('../models/Customer');
const { createLeadSchema, updateLeadSchema } = require('../validators/leadValidators');

async function ensureAccess(req, customerId) {
  const customer = await Customer.findById(customerId);
  if (!customer) return { error: 'Customer not found', status: 404 };
  if (req.user.role !== 'admin' && String(customer.ownerId) !== req.user.id)
    return { error: 'Forbidden', status: 403 };
  return { customer };
}

async function createLead(req, res) {
  const { error, value } = createLeadSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const { status, customer } = await ensureAccess(req, req.params.customerId);
  if (status) return res.status(status).json({ error: customer || 'Forbidden' });
  const lead = await Lead.create({ ...value, customerId: req.params.customerId });
  return res.status(201).json(lead);
}

async function listLeads(req, res) {
  const { status, customer } = await ensureAccess(req, req.params.customerId);
  if (status) return res.status(status).json({ error: customer || 'Forbidden' });
  const statusFilter = req.query.status;
  const filter = { customerId: req.params.customerId };
  if (statusFilter) filter.status = statusFilter;
  const leads = await Lead.find(filter).sort({ createdAt: -1 });
  return res.json(leads);
}

async function getLead(req, res) {
  const lead = await Lead.findById(req.params.leadId);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  const access = await ensureAccess(req, lead.customerId);
  if (access.status) return res.status(access.status).json({ error: access.customer || 'Forbidden' });
  return res.json(lead);
}

async function updateLead(req, res) {
  const { error, value } = updateLeadSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const lead = await Lead.findById(req.params.leadId);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  const access = await ensureAccess(req, lead.customerId);
  if (access.status) return res.status(access.status).json({ error: access.customer || 'Forbidden' });
  Object.assign(lead, value);
  await lead.save();
  return res.json(lead);
}

async function deleteLead(req, res) {
  const lead = await Lead.findById(req.params.leadId);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  const access = await ensureAccess(req, lead.customerId);
  if (access.status) return res.status(access.status).json({ error: access.customer || 'Forbidden' });
  await lead.deleteOne();
  return res.json({ success: true });
}

module.exports = { createLead, listLeads, getLead, updateLead, deleteLead };

