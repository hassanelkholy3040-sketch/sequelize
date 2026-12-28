import { ValidationError, UniqueConstraintError, ForeignKeyConstraintError } from "sequelize";

export class AppError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export const errorHandler = (err, req, res, next) => {
  if (err instanceof UniqueConstraintError) {
    return res.status(409).json({ message: "Email already exists." });
  }
  if (err instanceof ValidationError) {
    const errors = err.errors?.map((e) => e.message) ?? [];
    return res.status(400).json({ message: errors[0] ?? err.message, errors });
  }
  if (err instanceof ForeignKeyConstraintError) {
    return res.status(400).json({ message: "Invalid userId or postId." });
  }
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? "Something went wrong." : err.message });
};
