const validateCreateRecord = (data) => {
  const { amount, type, category, date } = data;

  if (!amount || !type || !category || !date) {
    throw new Error('Missing required fields');
  }

  if (isNaN(amount)) {
    throw new Error('Amount must be a number');
  }

  const types = ['INCOME', 'EXPENSE'];
  if (!types.includes(type)) {
    throw new Error('Invalid type');
  }
};

const validateUpdateRecord = (data) => {
  const { amount, type, category, date } = data;

  // At least one field must be present
  if (!amount && !type && !category && !date) {
    throw new Error('At least one field is required to update');
  }

  if (amount !== undefined && isNaN(amount)) {
    throw new Error('Amount must be a number');
  }

  const types = ['INCOME', 'EXPENSE'];
  if (type && !types.includes(type)) {
    throw new Error('Invalid type');
  }

  if (date && isNaN(new Date(date))) {
    throw new Error('Invalid date');
  }
};

module.exports = {
  validateCreateRecord,
  validateUpdateRecord
};

