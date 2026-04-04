const { loginUser } = require('../services/auth.service');

const login = async (req, res ,next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const err = new Error('Email and password required');
      err.statusCode = 400;
      throw err;
    }

    const data = await loginUser(email, password);

    res.json({
      success: true,
      message: 'Login successful',
      data
    });

  } catch (error){
    next(error);
  }
};

module.exports = { login };