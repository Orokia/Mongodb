import type {Request, Response} from "express";

export type CharacterType = {
  id:number,
  name:string,
  description:string,
  imageUrl?:string,
  createdAt:Date,
  updatedAd:Date
}
 
let characters:CharacterType[] = []


class charactersController{
    constructor(){

    }
    createOnecharacters(request:Request, response:Response){
        
         
            const body = request.body
           if(!body.name || !body.description){
            return response
            .status(400)
            .json({message:'il manque des donnée', error:true})
           }
            const newcharacter : CharacterType = {
              id:Date.now(),
              name:body.name,
              description:body.description,
              createdAt:new Date(),
              updatedAd:new Date()
          }
         
         
         
          characters.push(newcharacter)
         
          response.status(201).json({message:"Perso crée !", character : newcharacter})
        
    }
    getAllcharacters(request:Request, response:Response){
         
        
            if(characters.length === 0) {
            response.json({message:"Il n'y a aucun personnage en base ", results : null})
          } else {
            response.json({message:"Données trouvées ", results : characters})
          }
          response.json({message:"Données trouvées ", results : characters})
        
    }
    getOnecharacters(request:Request, response:Response){
      
          const id = Number(request.params.id);
          if (characters.length === 0) {
            response.json({message: "Il n'y a aucun personnage en base", results : characters});
          }
          const character = characters.find(c => c.id === id);
          if (!character) {
            response.json({ message: "Personnage non trouvé" });
          }
          response.json({ message: "Personnage trouvé", character });
        
    }
    replaceOnecharacters(request:Request, response:Response){
       
  const id = Number(request.params.id);
  const character = characters.find(c => c.id === id);
  if (!character) {
    return response.json({ message: "Personnage non trouvé" });
  }
 const body= request.body
  character.name = body.name
  character.description = body.description
  character.updatedAd = new Date();

  response.json({message: "personnage modifier", character})



    }
    deleteOnecharacters(request:Request, response:Response){
        
  const id = Number(request.params.id);
  const character = characters.find(c => c.id === id);
  if (!character) {
    return response.json({ message: "Personnage non trouvé" });
  
  
}
    }
}
export default charactersController;