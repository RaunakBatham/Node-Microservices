import { DataTypes, Model, Sequelize } from "sequelize";
import { sequelize } from "../utils/database";
import File from "./file.model";

class TemporaryToken extends Model {
  public id!: string;
  public token!: string;
  public fileId!: string;
  public expiresAt!: Date;
}

TemporaryToken.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    token: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    fileId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: File,
        key: "id",
      },
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "TemporaryToken",
    tableName: "temporary_tokens",
  }
);

File.hasMany(TemporaryToken, { foreignKey: "fileId" });
TemporaryToken.belongsTo(File, { foreignKey: "fileId" });

export default TemporaryToken;
