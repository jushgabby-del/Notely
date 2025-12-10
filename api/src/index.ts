import express, {  type Request, type Response, type  NextFunction } from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

import cors from 'cors';



// authentification
import { register, login, logout } from './controllers/auth.ts';

// middleware
import { checkDetails } from './middlewares/checkDetails.ts';
import  checkUsernameAndEmail  from './middlewares/checkUsernameandEmail.ts';
import { checkPasswordStrength } from './middlewares/checkPasswordStrength.ts';
import { verifyToken } from './middlewares/verifyToken.ts';

// controllers Notes
import {
  createNotes,
  getNotes,
  getSingleNotes,
  updateNotes,
  deleteNotes,
  restoreNotes,
  getTrashedNotes,
  completeNotes,
  incompleteNotes
} from './controllers/notes.ts';

import  validateNotesDetails from './middlewares/validateNotesDetails.ts';

//  controllers de user
import {
  changeUserPassword,
  deleteUserProfile,
  getUserProfile,
  updateUserProfile
} from './controllers/user.ts';

// CORS
app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
  })
);

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());


app.get("/", (req, res) => {
    res.status(200).send("<h1> welcome to notely backend </h1>")
} )
    
  
/* routes  auth */
app.post('/auth/register', checkDetails, checkUsernameAndEmail, checkPasswordStrength, register);
app.post('/auth/login', login);
app.post('/auth/logout', logout);

/* routes Notes */
app.post('/notes', verifyToken, validateNotesDetails, createNotes); 
app.get('/notes', verifyToken, getNotes);
app.get('/notes/trash', verifyToken, getTrashedNotes);
app.get('/notes/:id', verifyToken, getSingleNotes);
app.patch('/notes/complete/:id', verifyToken, completeNotes);
app.patch('/notes/incomplete/:id', verifyToken, incompleteNotes);
app.patch('/notes/update/:id', verifyToken, validateNotesDetails, updateNotes);
app.patch('/notes/restore/:id', verifyToken, restoreNotes);
app.delete('/notes/:id', verifyToken, deleteNotes);

/* routes  user */
app.get('/user/profile', verifyToken, getUserProfile);
app.patch('/user/profile', verifyToken, updateUserProfile);
app.delete('/user/profile', verifyToken, deleteUserProfile);
app.patch('/user/change-password', verifyToken, changeUserPassword);

const PORT = 50001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});