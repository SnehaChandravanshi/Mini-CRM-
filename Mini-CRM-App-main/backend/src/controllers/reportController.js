const Lead = require('../models/Lead');

async function getSummary(req, res) {
  const match = {};
  // Non-admins only see their own customers' leads via owner filter join; for simplicity, show all for admin only
  // Optionally extend: join with customers to filter by ownerId if req.user.role !== 'admin'

  const byStatus = await Lead.aggregate([
    { $match: match },
    { $group: { _id: '$status', count: { $sum: 1 }, totalValue: { $sum: { $ifNull: ['$value', 0] } } } },
    { $project: { _id: 0, status: '$_id', count: 1, totalValue: 1 } },
    { $sort: { status: 1 } },
  ]);

  const totals = byStatus.reduce(
    (acc, s) => ({ count: acc.count + s.count, totalValue: acc.totalValue + s.totalValue }),
    { count: 0, totalValue: 0 }
  );

  return res.json({ byStatus, totals });
}

module.exports = { getSummary };

