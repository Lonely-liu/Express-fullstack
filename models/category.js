'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Category extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Category.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: '名称必须存在'
        },
        notEmpty: {
          msg: '名称不能为空'
        },
        len: {
          args: [2, 25],
          msg: '长度必须在2-25个字符之间'
        },
        async isUnique(value) {
          const category = await Category.findOne({
            where: {
              name: value
            }
          })
          if (category) {
            throw new Error('名称已存在')
          }
        }
      }
    },
    rank: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: '排序必须存在'
        },
        isInt: {
          msg: '排序必须为数字'
        },
        min: {
          args: [0],
          msg: '排序必须大于0'
        }
      }
    }
  }, {
    sequelize,
    modelName: 'Category',
  });
  return Category;
};