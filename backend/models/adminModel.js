const mongoose = require("mongoose");
const crypto = require("crypto");

const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    salt: { type: String, required: true },
    name: { type: String, default: "Salman Karim" },
    role: { type: String, default: "Super Admin" },
  },
  { timestamps: true }
);

adminSchema.statics.hashPassword = function (password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const passwordHash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, passwordHash };
};

adminSchema.methods.verifyPassword = function (password) {
  const hash = crypto.scryptSync(password, this.salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(this.passwordHash, "hex"), Buffer.from(hash, "hex"));
};

module.exports = mongoose.model("Admin", adminSchema);
