const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const JWT_SECRET = process.env.JWT_SECRET;

exports.register = async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  try {
    await db.query("INSERT INTO users (email, password_hash) VALUES (?, ?)", [email, hash]);
    res.json({ ok: true });
  } catch {
    res.status(400).json({ error: "User already exists" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  const user = rows[0];

  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
  res.json({ token });
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  const token = crypto.randomBytes(32).toString('hex');
  await db.query("UPDATE users SET reset_token=? WHERE email=?", [token, email]);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 587,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const resetURL = `${process.env.FRONTEND_URL}/reset-password?token=${token}&email=${email}`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Password Reset",
    text: resetURL
  });

  res.json({ ok: true });
};

exports.resetPassword = async (req, res) => {
  const { token, email, newPassword } = req.body;

  const hash = await bcrypt.hash(newPassword, 10);
  await db.query(
    "UPDATE users SET password_hash = ?, reset_token = NULL WHERE email = ? AND reset_token = ?",
    [hash, email, token]
  );

  res.json({ ok: true });
};
