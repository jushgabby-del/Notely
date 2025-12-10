import { type Request, type Response, type NextFunction } from 'express'; 
import jwt from 'jsonwebtoken';

interface User {
id: string; 
firstname: string; 
lastName: string; 
username: string; 
emailAddress: string; 
}

export function verifyToken(req: Request, res: Response, next: NextFunction) {
  

    const { authToken } = req.cookies;
    
    if (!authToken) {

        return res.status(401).send('Access Denied: please login !');
    }
    try {
    const decoded = jwt.verify(authToken, process.env.JWT_SECRET_KEY!) as User;
    req .user = decoded;
    next();                                         
     res.send("verifying...");
} 
catch (error) {
     res.status(400).json({message: "Access denied. Try Again "});
     } }

