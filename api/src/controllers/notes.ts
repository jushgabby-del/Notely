import { type Request, type Response } from 'express';
import { PrismaClient } from '@prisma/client';
import prisma from "../config/prisma.ts"




export const createNotes = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;

    await prisma.notes.create({
      data: {
        title,
        description,
        userId: req.user.id,
      },
    });

    res.send(`${req.user.username} created a notes`);
  } catch (error) {
    res.status(500).send('Error creating notes');
  }
};


export const getNotes = async (req: Request, res: Response) => {
  try {
    const notes = await prisma.notes.findMany({
      where: {
        userId: req.user.id,
        isDeleted: false,
      },
    });

    res.status(200).json(notes);
  } catch (error) {
    res.status(500).send('Error retrieving notes');
  },
 export const getEntry = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const notes = await prisma.notes.findFirst({
      where: { id: Number(id) },
    });

   if (!notes || notes.isDeleted || notes.userId !== req.user.id) {
    return res.status(404).send('notes not found');
    }

    res.status(200).json(notes);
  } catch (error) {
    res.status(500).send('Error retrieving notes');
}
}} 



export const updateNotes = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const { title, description } = req.body;

    const notes = await client.notes.updateMany({
      where: {
        id: Number(id),
        userId,
        isDeleted: false,
      },
      data: {
        title: title || undefined,
        description: description || undefined,
        isCompleted: false,
      },
    });

    if (notes.count === 0) {
      return res.status(404).send('notes not found or not authorized');
    }

    res.status(200).json({ message: 'notes updated successfully' });
  } catch (error) {
    res.status(500).send('Error updating notes');
  }
};








export const deleteNotes = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const notes = await client.notes.updateMany({
      where: {
        id: Number(id),
        userId: req.user.id,
        isDeleted: false,
      },
      data: {
        isDeleted: true,
      },
    });

    if (notes.count === 0) {
      return res.status(404).send('notes not found or not authorized');
    }

    res.status(200).json({ message: 'notes deleted successfully' });
  } catch (error) {
    res.status(500).send('Error deleting notes');
  }
};


export const getTrashedNotes = async (req: Request, res: Response) => {
  try {
    const notes= await client.notes.findMany({
      where: {
        userId: req.user.id,
        isDeleted: true,
      },
    });

    res.status(200).json(notes);
  } catch (error) {
    res.status(500).send('Error retrieving trashed notes');
  }
};

export const restoreNotes = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;      

    const notes = await client.notes.updateMany({
      where: {
        id: Number(id), 
        userId: req.user.id,
        isDeleted: true,
      },    

        data: { 
        isDeleted: false,
      },
    });     
    if (notes.count === 0) {
      return res.status(404).send('notes not found or not authorized');
    }   
    res.status(200).json({ message: 'notes restored successfully' });
  } catch (error) {         

    res.status(500).send('Error restoring notes');
    }
};  
    export const getSingleNotes = getNotes;   
