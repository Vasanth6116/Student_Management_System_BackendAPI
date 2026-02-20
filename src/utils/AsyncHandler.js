const asyncHandler = (responserHandler) => {
   return (req, res, next) => {
      Promise.resolve(responserHandler(req, res, next)).catch((err) =>
         next(err),
      );
   };
};
export default asyncHandler;
