'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Users extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Users.init({
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: '邮箱必须填写'
        },
        notEmpty: {
          msg: '邮箱不能为空'
        },
        isEmail: {
          msg: '邮箱格式不正确'
        },
        async validateEmail(value) {
          const user = await Users.findOne({
            where: {
              email: value
            }
          })
          if (user) {
            throw new Error('邮箱已存在')
          }
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      set(val) {
        this.setDataValue('password', md5(val))
      }
    },
    nickname: {
      type: DataTypes.STRING,
      allowNull: false,
      // unique: { msg: '昵称已存在，请选择其他昵称' },
      validate: {
        notNull: {
          msg: '昵称必须填写'
        },
        notEmpty: {
          msg: '昵称不能为空'
        },
        len: {
          args: [2, 25],
          msg: '长度必须在2-25个字符之间'
        }
      }
    },
    sex: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isIn: {
          args: [[0, 1, 2]],
          msg: '性别只能是，男：1 女：0 未选择：2'
        }
      }
    },
    company: DataTypes.STRING,
    introduce: DataTypes.TEXT,
    role: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isIn: {
          args: [[0, 1]],
          msg: '角色只能是，超级管理员：100 普通用户：0'
        },
        notEmpty: {
          msg: '角色不能为空'
        },
        notNull: {
          msg: '角色必须填写'
        }
      }
    },
    avatar: {
      type: DataTypes.STRING,
      validate: {
        isUrl: {
          msg: '头像必须是一个URL地址'
        },
      }
    },
  }, {
    sequelize,
    modelName: 'Users',
  });
  return Users;
};