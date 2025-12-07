import jwt, { JwtPayload } from 'jsonwebtoken';
import { NextFunction, Request, Response } from "express";
import config from '../config';

const auth = (...roles: string[]) => {

    return async (req: Request, res: Response, next: NextFunction) => {

        try {
            const authHeader = req.headers.authorization;

            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({
                    success: false,
                    message: "No token provided"
                });
            }

            const token = authHeader.split(" ")[1];

            const decode = jwt.verify(
                token as string,
                config.JWT_SECRET as string
            ) as JwtPayload;

            req.user = decode

            if (roles.length > 0 && !roles.includes(decode.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden"
                })
            }


            next()
        } catch (err: any) {
            err.status(401).json({
                message: "Invalid or expired token",
                error: err.message
            })

        }

    }

}

export default auth