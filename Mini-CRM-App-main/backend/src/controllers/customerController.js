const Customer = require('../models/Customer');
const Lead = require('../models/Lead');
const { createCustomerSchema, updateCustomerSchema } = require('../validators/customerValidators');

async function createCustomer(req, res) {
  const { error, value } = createCustomerSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const customer = await Customer.create({ ...value, ownerId: req.user.id });
  return res.status(201).json(customer);
}

async function listCustomers(req, res) {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = Math.min(parseInt(req.query.limit, 10) || 10, 100);
  const search = (req.query.search || '').trim();
  const query = {};
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }
  const ownerFilter = req.user.role === 'admin' ? {} : { ownerId: req.user.id };
  const filter = { ...query, ...ownerFilter };
  const [items, total] = await Promise.all([
    Customer.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Customer.countDocuments(filter),
  ]);
  return res.json({ items, total, page, pages: Math.ceil(total / limit) });
}

async function getCustomer(req, res) {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ error: 'Customer not found' });
  if (req.user.role !== 'admin' && String(customer.ownerId) !== req.user.id)
    return res.status(403).json({ error: 'Forbidden' });
  const leads = await Lead.find({ customerId: customer._id }).sort({ createdAt: -1 });
  return res.json({ customer, leads });
}

async function updateCustomer(req, res) {
  const { error, value } = updateCustomerSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ error: 'Customer not found' });
  if (req.user.role !== 'admin' && String(customer.ownerId) !== req.user.id)
    return res.status(403).json({ error: 'Forbidden' });
  Object.assign(customer, value);
  await customer.save();
  return res.json(customer);
}

async function deleteCustomer(req, res) {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ error: 'Customer not found' });
  if (req.user.role !== 'admin' && String(customer.ownerId) !== req.user.id)
    return res.status(403).json({ error: 'Forbidden' });
  await Promise.all([
    Lead.deleteMany({ customerId: customer._id }),
    customer.deleteOne(),
  ]);
  return res.json({ success: true });
}

module.exports = { createCustomer, listCustomers, getCustomer, updateCustomer, deleteCustomer };

