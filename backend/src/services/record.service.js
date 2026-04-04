const prisma = require('../config/db');

const createRecord = async (data) => {
  return prisma.record.create({
    data : {
        ...data, date: new Date(data.date)  
    }
  });
};

const getRecords = async (query) => {
  const { type, category, startDate, endDate } = query;

  const filters = {};

  if (type) filters.type = type;
  if (category) filters.category = category;

  if (startDate || endDate) {
    filters.date = {};
    if (startDate) filters.date.gte = new Date(startDate);
    if (endDate) filters.date.lte = new Date(endDate);
  }

  return prisma.record.findMany({
    where: filters,
    orderBy: { date: 'desc' }
  });
};

const updateRecord = async (id, data) => {
    if (data.date) {
        data.date = new Date(data.date);
    }
  return prisma.record.update({
    where: { id },
    data 
  });
};

const deleteRecord = async (id) => {
  return prisma.record.delete({
    where: { id }
  });
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
};