import { DataTypes, Model, Sequelize } from "sequelize";
import { sequelize } from "../utils/database";

class File extends Model {
  public id!: string;
  public originalName!: string;
  public storedName!: string;
  public path!: string;
  public size!: number;
  public userId!: string;
}

File.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    originalName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    storedName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    path: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    userId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "File",
    tableName: "files",
  }
);

export default File;
