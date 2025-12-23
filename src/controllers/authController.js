const auth = require("../models/authModel");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    await auth.register(name, email, password);
    return res.status(200).json({
      status: 200,
      message: "User registered successfully",
    })
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Server not working",
      error: error.message
    })
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await auth.login(email, password);

    return res.status(200).json({
      status: 200,
      message: "Login successful",
      token: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Server not working",
      error: error.message
    })
  }
};
