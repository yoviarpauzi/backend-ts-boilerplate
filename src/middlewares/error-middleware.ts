import { Request, Response, NextFunction } from "express";
import CustomError from "../errors/custom-error";

const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof CustomError) {
    return res.status(err.status).json({
      status: "error",
      message: err.message,
    });
  } else {
    return res.status(500).json({
      status: "error",
      message: err.message || "Internal Server Error",
    });
  }
};

export default errorMiddleware;
