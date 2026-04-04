const prisma = require('../config/db');

const getSummary = async () => {
  const income = await prisma.record.aggregate({
    where: { type: 'INCOME' },
    _sum: { amount: true }
  });

  const expense = await prisma.record.aggregate({
    where: { type: 'EXPENSE' },
    _sum: { amount: true }
  });

  const totalIncome = income._sum.amount || 0;
  const totalExpense = expense._sum.amount || 0;

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense
  };
};

const getCategoryWise = async () => {
  const data = await prisma.record.groupBy({
    by: ['category'],
    _sum: {
      amount: true
    }
  });

  return data.map(item => ({
    category: item.category,
    total: item._sum.amount
  }));
};

const getTrends = async () => {
  const records = await prisma.record.findMany();

  const map = {};

  records.forEach(r => {
    const month = new Date(r.date).toISOString().slice(0, 7); // YYYY-MM

    if (!map[month]) {
      map[month] = {
        month,
        income: 0,
        expense: 0
      };
    }

    if (r.type === 'INCOME') {
      map[month].income += Number(r.amount);
    } else {
      map[month].expense += Number(r.amount);
    }
  });

  return Object.values(map);
};

const getRecent = async () => {
  return prisma.record.findMany({
    orderBy: {
      date: 'desc'
    },
    take: 5
  });
};

module.exports = {
  getSummary,
  getCategoryWise,
  getTrends,
  getRecent
};