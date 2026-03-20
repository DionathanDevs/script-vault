// Centralized error handling middleware
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    // Don't leak internal errors in production
    const response = {
        error: {
            message,
            ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
        },
    };

    console.error(`[ERROR] ${status} - ${message}`);
    res.status(status).json(response);
};

export default errorHandler;
