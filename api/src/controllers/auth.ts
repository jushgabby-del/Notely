import { type Request, type Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import  {PrismaClient } from "@prisma/client";
import prisma from "../config/prisma.ts"


//  REGISTER User
export const register = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, emailAddress, userName, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        firstName,
        lastName,
        emailAddress,
        userName,
        password: hashedPassword,
      },
    });

    res.status(201).json("User registered successfully");
  } catch (error) {
    console.error(error);
    res.status(500).json("Error registering user");
  }
};

//  LOGIN IN USER
export const login = async (req: Request, res: Response) => {
  try {
    const { identifier, password } = req.body;        
    const user = await prisma.user.findUnique({
        where: { 
          OR: [{userName: identifier }, {emailAddress: identifier}]
         }

    });

    if (!user) {
      return res.status(404).json("Invalid login credentials");
    }   
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json("Invalid login credentials");
    }


  //payload
    const payload = {
      id: user.id,
      username: user.userName,
      firstname: user.firstName,
      lastname: user.lastName,
      emailAddress: user.emailAddress

    }
    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET as string,
      { expiresIn: "1h" }
    );
    res.status(200).cookie("authToken", token).json(payload);
    } catch (error) {
    console.error(error); 
    res.status(500).json("Error logging in user");
  }
};  
// LOGOUT USER
export const logout = async (req: Request, res: Response) => {
  try {     

    res.status(200).clearCookie("authToken").json({message:"User logged out successfully"});
    } catch (error) {
    console.error(error);
    res.status(500).json("Error logging out user");
  }
};  
