import { User } from "../../DB/models/index.js";
import { AppError } from "../../utils/error.js";

export const signup = async (req, res) => {
  const { name, email, password, role } = req.body ?? {};

  if (email && (await User.findOne({ where: { email } }))) {
    throw new AppError("Email already exists.", 409);
  }

  const user = User.build({ name, email, password, role });
  await user.save();

  res.status(201).json({ message: "User added successfully." });
};

export const createOrUpdate = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) throw new AppError("Invalid id.");

  // MySQL محتاج كل الأعمدة الإجبارية في الـ upsert، فبندمج القديم مع الجديد
  const existing = await User.findByPk(id);

  if (!existing) {
    const { name, email, password } = req.body ?? {};
    if (!name || !email || !password) {
      throw new AppError("name, email and password are required to create a user.");
    }
  }

  await User.upsert({ ...existing?.toJSON(), ...req.body, id }, { validate: false });

  res.json({ message: "User created or updated successfully" });
};

export const getByEmail = async (req, res) => {
  const { email } = req.query;
  if (!email) throw new AppError("email query is required.");

  const user = await User.findOne({ where: { email }, attributes: { exclude: ["password"] } });
  if (!user) throw new AppError("no user found", 404);

  res.json({ user });
};

export const getById = async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ["role", "password"] },
  });
  if (!user) throw new AppError("no user found", 404);

  res.json(user);
};
