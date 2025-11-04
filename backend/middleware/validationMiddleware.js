const validateEmail = (email) => {
  const re = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return re.test(email);
};

const registerValidation = (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please fill in all fields" });
  }
  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters" });
  }
  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Please enter a valid email" });
  }
  next();
};

const loginValidation = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Please fill in all fields" });
  }
  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Please enter a valid email" });
  }
  next();
};

module.exports = {
  registerValidation,
  loginValidation,
};
