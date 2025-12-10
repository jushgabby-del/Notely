
import * as express from "express";

interface User {
id: string; 
firstname: string; 
lastName: string; 
username: string; 
emailAddress: string; 
}


declare global {
namespace Express {
interface Request {
user:User}}}