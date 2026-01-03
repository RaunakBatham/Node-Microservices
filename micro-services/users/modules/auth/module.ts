import { Request, Response } from "express";

export const verify = (req: Request, res: Response) => {
  // @ts-ignore
  res.json({ user: req.user });
};
