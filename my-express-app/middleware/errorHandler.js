const constants = require("../constants");

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    let title;

    switch (statusCode) {
        case constants.VALIDATION_ERROR:
            title = "Validation Failed";
            break;
        case constants.UNAUTHORIZED:
            title = "Unauthorized";
            break;
        case constants.FORBIDDEN:
            title = "Forbidden";
            break;
        case constants.NOT_FOUND:
            title = "Not Found";
            break;
        case constants.SERVER_ERROR:
            title = "Server Error";
            break;
        default:
            title = "Unknown Error";
            break;
    }

    res.status(statusCode).json({
        title,
        message: err.message,
        stackTrace: err.stack
    });
};

module.exports = errorHandler;