const express = require("express");
const router = express.Router();
const { Users } = require("../../models");
const { Op } = require("sequelize");
const { NotFoundError, ResultRes } = require("../../utils/response");
const bcrypt = require("bcryptjs");

/**
 * @description 查询用户列表
 */
router.get("/", async function (req, res, next) {
  try {
    const query = req.query;

    const page = Math.abs(Number(query.page)) || 1;
    const pageSize = Math.abs(Number(query.pageSize)) || 10;

    const offset = (page - 1) * 10;

    const condition = {
      order: [["id", "desc"]],
      where: {},
      limit: pageSize,
      offset,
    };

    if (query?.title) {
      condition.where = {
        title: {
          [Op.like]: `%${query.title}%`,
        },
      };
    }

    // const users = await Users.findAll(condition);
    const { count, rows } = await Users.findAndCountAll(condition);
    ResultRes.success(res, "查询用户成功", {
      users: rows,
      pagination: {
        page,
        pageSize,
        count,
      },
    });
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 查询用户详情
 */
router.get("/:id", async function (req, res, next) {
  try {
    const user = await getUsers(req);
    ResultRes.success(res, "查询用户成功", user);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 创建用户
 */
router.post("/", async function (req, res, next) {
  try {
    const body = filterBody(req);
    body.password = bcrypt.hashSync(body.password, 10);
    const user = await Users.create(body);
    ResultRes.success(res, null, user, 201);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 删除用户
 */
// router.delete("/:id", async function (req, res, next) {
//   try {
//     const user = await getUsers(req);
//     await user.destroy();
//     ResultRes.success(res);
//   } catch (error) {
//     console.log('error-----:', error);
//
//     ResultRes.error(res, error);
//   }
// });

/**
 * @description 修改用户
 */
router.put("/:id", async function (req, res, next) {
  try {
    const user = await getUsers(req);
    const body = filterBody(req);
    await user.update(body);
    ResultRes.success(res);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 过滤用户提交数据
 * @param {*} req
 * @returns
 */
function filterBody(req) {
  return {
    email: req.body.email,
    nickname: req.body.nickname,
    sex: req.body.sex,
    company: req.body.company,
    introduce: req.body.introduce,
    role: req.body.role,
  };
}

/**
 * @description 查询当前用户
 * @param {*} req
 * @returns
 */
async function getUsers(req) {
  const { id } = req.params;
  const user = await Users.findByPk(id);
  if (!user) {
    throw new NotFoundError(`ID: ${id}的用户没有找到`);
  }
  return user;
}

module.exports = router;
