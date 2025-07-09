import { Model, DataTypes } from "sequelize";
import { sequelize } from "../utils/database";

class SmsLog extends Model {
  public id!: number;
  public to!: string;
  public from!: string;
  public body!: string;
  public status!: "success" | "failed";
  public providerResponse!: string;
  public errorMessage?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

SmsLog.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    to: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    from: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    body: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("success", "failed"),
      allowNull: false,
    },
    providerResponse: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    errorMessage: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "SmsLog",
    tableName: "sms_logs",
    timestamps: true,
  }
);

export default SmsLog;
