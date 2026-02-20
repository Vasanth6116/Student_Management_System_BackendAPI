export default class ApiError extends Error{
    constructor(statuscode,message,error=null)
    {
        super(message),
        this.statuscode = statuscode,
        this.error = error,
        Error.captureStackTrace(this,this.constrctor);
    }
}