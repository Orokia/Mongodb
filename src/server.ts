import express, { response } from "express";
import {charactersRouter} from './routers/charactersRouter.ts';


const app = express();

app.use(express.json())

app.get("/", (request, response) => {
  response.json({ message: "Tout est bon surroute principale" });
});

app.get("/question", async (request, response) => {
  try {
    const fetchRequest = await fetch(
      "[opentdb.com](https://opentdb.com/api.php?amount=10&category=9&difficulty=easy)"
    );

    if (fetchRequest.ok) {
      const data = await fetchRequest.json();
      response.json(data);
    } else {
      throw new Error("Réponse non valide de l'API");
    }
  } catch (error) {
    response
      .status(503)
      .json({ message: "Il y a un problème chez nous", erreur: true });
  }
});

app.listen(300, () => {
  console.log("Server en fonctionnement sur [localhost](http://localhost:300)");
});





app.use('/characters', charactersRouter)



app.listen(3000, () => {
  console.log("Server en fonctionnement sur [localhost](http://localhost:3000)");
});