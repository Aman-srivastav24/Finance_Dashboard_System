const dashboardService = require('../services/dashboard.service');
const asyncHandler = require('../utils/asyncHandler');

const summary = asyncHandler(async (req, res) => {
  const data = await dashboardService.getSummary();

  res.json({ success: true, data });
});

const category = asyncHandler(async (req, res) => {
  const data = await dashboardService.getCategoryWise();

  res.json({ success: true, data });
});

const trends = asyncHandler(async (req, res) => {
  const data = await dashboardService.getTrends();

  res.json({ success: true, data });
});

const recent = asyncHandler(async (req, res) => {
  const data = await dashboardService.getRecent();

  res.json({ success: true, data });
});

module.exports = { summary, category, trends, recent };