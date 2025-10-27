import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password: string;
  age?: number | null;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
  city?: string | null;
}

class User extends Model<UserAttributes, Partial<UserAttributes>> implements UserAttributes {
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public age?: number | null;
  public status!: string;
  public createdAt?: Date;
  public updatedAt?: Date;
  public city?: string | null;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    age: {
      type: DataTypes.INTEGER
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'active'
    },
    city: {
      type: DataTypes.STRING
    }
  },
  {
    sequelize,
    tableName: 'users'
  }
);

export default User;
