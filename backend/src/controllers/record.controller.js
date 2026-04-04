const recordService = require('../services/record.service');
const { validateCreateRecord, validateUpdateRecord } = require('../validators/record.validator');
const asyncHandler = require('../utils/asyncHandler');

const createRecord = asyncHandler(async (req, res) => {
  validateCreateRecord(req.body);

  const record = await recordService.createRecord(req.body);

  res.json({
    success: true,
    message: 'Record created',
    data: record
  });
});

const getRecords = asyncHandler(async (req, res) => {
  const records = await recordService.getRecords(req.query);

  res.json({
    success: true,
    data: records
  });
});

const updateRecord = asyncHandler(async (req, res) => {
  validateUpdateRecord(req.body);

  const record = await recordService.updateRecord(req.params.id, req.body);

  res.json({
    success: true,
    message: 'Record updated',
    data: record
  });
});

const deleteRecord = asyncHandler(async (req, res) => {
  await recordService.deleteRecord(req.params.id);

  res.json({
    success: true,
    message: 'Record deleted'
  });
});

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
};