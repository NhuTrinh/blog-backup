const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Post = sequelize.define(
  "Post",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    authorId: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "Admin",
    }
  },
  {
    tableName: "Posts",
    timestamps: true,
    createdAt: true,
    updatedAt: true,
  }
);

module.exports = Post;
