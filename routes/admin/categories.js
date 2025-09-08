const express = require("express");
const router = express.Router();
const { Category } = require("../../models");
const { Op } = require("sequelize");
const { NotFoundError, ResultRes } = require("../../utils/response");

/**
 * @description 查询分类列表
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

    if (query?.name) {
      condition.where = {
        name: {
          [Op.like]: `%${query.name}%`,
        },
      };
    }

    // const categories = await Category.findAll(condition);
    const { count, rows } = await Category.findAndCountAll(condition);
    ResultRes.success(res, "查询分类成功", {
      categories: rows,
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
 * @description 查询分类详情
 */
router.get("/:id", async function (req, res, next) {
  try {
    const article = await getCategory(req);
    ResultRes.success(res, "查询分类成功", article);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 创建分类
 */
router.post("/", async function (req, res, next) {
  try {
    const body = filterBody(req);
    const article = await Category.create(body);
    ResultRes.success(res, null, article, 201);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 删除分类
 */
router.delete("/:id", async function (req, res, next) {
  try {
    const article = await getCategory(req);
    await article.destroy();
    ResultRes.success(res);
  } catch (error) {
    console.log('error-----:', error);
    
    ResultRes.error(res, error);
  }
});

/**
 * @description 修改分类
 */
router.put("/:id", async function (req, res, next) {
  try {
    const article = await getCategory(req);
    const body = filterBody(req);
    await article.update(body);
    ResultRes.success(res);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 过滤分类提交数据
 * @param {*} req
 * @returns
 */
function filterBody(req) {
  return {
    name: req.body.name,
    rank: req.body.rank,
  };
}

/**
 * @description 查询当前分类
 * @param {*} req
 * @returns
 */
async function getCategory(req) {
  const { id } = req.params;
  const article = await Category.findByPk(id);
  if (!article) {
    throw new NotFoundError(`ID: ${id}的分类没有找到`);
  }
  return article;
}

module.exports = router;
