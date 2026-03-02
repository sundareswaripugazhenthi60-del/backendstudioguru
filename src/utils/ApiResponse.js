class ApiResponse {
  static success(res, statusCode = 200, message = "Success", data = null) {
    return res.status(statusCode).json({
      success: true,
      message,
      count: Array.isArray(data) ? data.length : undefined,
      data,
    });
  }

  static error(res, statusCode = 500, message = "Server Error") {
    return res.status(statusCode).json({
      success: false,
      message,
    });
  }
}

module.exports = ApiResponse;