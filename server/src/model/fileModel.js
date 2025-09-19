import sequelize from "../config/db_config.js";
import { DataTypes } from "sequelize";

export const File = sequelize.define("file", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  userId: DataTypes.UUID,
  folderId: DataTypes.UUID,
  origName: DataTypes.STRING,
  mime: DataTypes.STRING,
  size: DataTypes.INTEGER,
  storedPath: DataTypes.STRING,
  encryptedFileKey: DataTypes.TEXT,
  fileKeyIv: DataTypes.STRING,
});
