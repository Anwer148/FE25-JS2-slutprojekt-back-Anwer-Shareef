Förtsta steget om man körs det lokalt på sin dator:

   zsh
   npm install

    zsh
    npm run build


  Andra steget starta man servern:

    zsh
    npm run dev

**Root Endpoint**
**Tasks**

   **Get** hmäta alla uggifter så skriver man `/tasks` i postman eller man till thämta specifik id då skriver man  `/tasks/:id`

   **PATCH** uppdatera id `/tasks/:id`

   **POST** Lägga till en ny uppgifter `/tasks`

   [
    {
        
        "title": "",
        "description": "",
        "category": "",
        "status": ""
        
    }
]

   **DELETE** Ta bort uppgiter `/tasks/:id`


**Members**


   **GET** Hämta alla medlemar `/members`


   **POST** Lägga till nya medlem `/members`

   {
        "name": "",
        "roles": [""]
    }