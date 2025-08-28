class NotFoundError extends Error {
  constructor(msg) {
    super(msg);
    this.name = msg;
  }
}

class ResultRes {
  static success(res, message = "success", data = {}, code = 200) {
    res.status(code).json({
      status: true,
      message,
      data,
    });
  }
  static error(res, error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        status: false,
        message: "请求参数错误",
        errors: error.errors?.map(e => e.message),
      });
    }
    if (error.name === "NotFoundError") {
      return res.status(404).json({
        status: false,
        message: "资源不存在",
        errors: [error.message],
      });
    }
    return res.status(500).json({
      status: false,
      message: "系统错误",
      errors: [error.message],
    });
  }
}

module.exports = {
  ResultRes,
  NotFoundError,
};
