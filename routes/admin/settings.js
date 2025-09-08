const express = require("express");
const router = express.Router();
const { Setting } = require("../../models");
const { NotFoundError, ResultRes } = require("../../utils/response");

/**
 * @description 查询系统设置详情
 */
router.get("/", async function (req, res, next) {
  try {
    const setting = await getSetting();
    ResultRes.success(res, "查询系统设置成功", setting);
  } catch (error) {
    ResultRes.error(res, error);
  }
});


/**
 * @description 修改系统设置
 */
router.put("/", async function (req, res, next) {
  try {
    const setting = await getSetting();
    const body = filterBody(req);
    await setting.update(body);
    ResultRes.success(res);
  } catch (error) {
    ResultRes.error(res, error);
  }
});

/**
 * @description 过滤系统设置提交数据
 * @param {*} req
 * @returns
 */
function filterBody(req) {
  return {
    name: req.body.name,
    icp: req.body.icp,
    copyright: req.body.copyright,
  };
}

/**
 * @description 查询当前系统设置
 * @returns
 */
async function getSetting() {
  // const { id } = req.params;
  // const setting = await Setting.findByPk(id);
  const setting = await Setting.findOne();
  if (!setting) {
    throw new NotFoundError(`初始化系统设置没有找到，请运行种子文件`);
  }
  return setting;
}

module.exports = router;
