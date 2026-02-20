export const SendResponse = (res, statuscode, message, data) => {
    return res.status(statuscode).json({ message, data });
  };
  