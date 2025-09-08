'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Course.init({
    categoryId: DataTypes.STRING,
    name: DataTypes.STRING,
    img: DataTypes.STRING,
    recommended: DataTypes.STRING,
    introductory: DataTypes.STRING,
    content: DataTypes.STRING,
    likesCount: DataTypes.STRING,
    chaptersCount: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Course',
  });
  return Course;
};