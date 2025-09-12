import { DataTypes } from "sequelize";
import sequelize from "../config/db_config.js";

const User = sequelize.define("User", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
});
