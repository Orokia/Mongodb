import express from 'express';
import CharactersController from '../controllers/charactersController.ts';
const charactersRouter =express.Router();


const charactersController= new CharactersController();

charactersRouter.post('/', charactersController.createOnecharacters);

 
 
charactersRouter.get('/',charactersController.getAllcharacters)


charactersRouter.get('/:id', charactersController.getOnecharacters);


charactersRouter.put('/:id', charactersController.replaceOnecharacters);

charactersRouter.delete('/:id',charactersController.deleteOnecharacters)
export {charactersRouter} ;
