const errorHandler = (err, req, res, next) => {
   const statuscode = err.statuscode || 500;
   res.status(statuscode).json({
      message: err.message,
      error: err.error || null,
   });
};
export default errorHandler;
