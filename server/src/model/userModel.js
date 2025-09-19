import sequelize from "../config/db_config.js";
import { DataTypes } from "sequelize";

export const User = sequelize.define("User", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
  },

  hashedAccessPassword: DataTypes.STRING, // ✅ corrected
  hashedDeletePassword: DataTypes.STRING, // ✅ corrected

  wrappedUmkAccess: DataTypes.TEXT,
  accessSalt: DataTypes.STRING,
  accessIv: DataTypes.STRING,
  accessTag: DataTypes.STRING,

  wrappedUmkDelete: DataTypes.TEXT,
  deleteSalt: DataTypes.STRING,
  deleteIv: DataTypes.STRING,
  deleteTag: DataTypes.STRING,

  wrappedUmkMnemonic: DataTypes.TEXT,
  mnemonicSalt: DataTypes.STRING,
  mnemonicIv: DataTypes.STRING,
  mnemonicTag: DataTypes.STRING,

  wrappedUmkAdmin: DataTypes.TEXT,
  adminIv: DataTypes.STRING,
  adminTag: DataTypes.STRING,

  isLocked: { type: DataTypes.BOOLEAN, defaultValue: false },
});
