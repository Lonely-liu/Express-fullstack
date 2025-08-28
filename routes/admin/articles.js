const express = require("express");
const router = express.Router();
const { Article } = require("../../models");
const { Op } = require("sequelize");
const { NotFoundError, ResultRes } = require("../../utils/response");

/**
 * @description 查询文章列表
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

    // const articles = await Article.findAll(condition);
    const { count, rows } = await Article.findAndCountAll(condition);
    ResultRes.success(res, "查询文章成功", {
      articles: rows,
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
 * @description 查询文章详情
 */
router.get("/:id", async function (req, res, next) {
  try {
    const article = await getArticle(req);
    ResultRes.success(res, "查询文章成功", article);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 创建文章
 */
router.post("/", async function (req, res, next) {
  try {
    const body = filterBody(req);
    const article = await Article.create(body);
    ResultRes.success(res, null, article, 201);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 删除文章
 */
router.delete("/:id", async function (req, res, next) {
  try {
    const article = await getArticle(req);
    await article.destroy();
    ResultRes.success(res);
  } catch (error) {
    console.log('error-----:', error);
    
    ResultRes.error(res, error);
  }
});

/**
 * @description 修改文章
 */
router.put("/:id", async function (req, res, next) {
  try {
    const article = await getArticle(req);
    const body = filterBody(req);
    await article.update(body);
    ResultRes.success(res);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 过滤文章提交数据
 * @param {*} req
 * @returns
 */
function filterBody(req) {
  return {
    title: req.body.title,
    content: req.body.content,
  };
}

/**
 * @description 查询当前文章
 * @param {*} req
 * @returns
 */
async function getArticle(req) {
  const { id } = req.params;
  const article = await Article.findByPk(id);
  if (!article) {
    throw new NotFoundError(`ID: ${id}的文章没有找到`);
  }
  return article;
}

module.exports = router;
