import { useState } from 'react'
import './App.css'



function ToDo({Todo,date}){
  return <li>Créé le {date} : {Todo}</li>


}

function App(){
  const DATE = new Date()
  return <article>
    <h1>{DATE.toLocaleString()}</h1>
    <ul>
      < ToDo date={DATE.toLocaleString()} Todo="Installer un serveur nodejs"/>
      < ToDo date={DATE.toLocaleString()} Todo="Connecter la BDD avec le serveur"/>
      < ToDo date={DATE.toLocaleString()} Todo="Créer un affichage front end en SPA"/>
    </ul>
    
  </article>
}
//< ToDo date={DATE.toLocaleString()} Todo=">Mettre en place une API REST"/>
//< ToDo date={DATE.toLocaleString()} Todo="Gérer les requètes  formulaires"/>

export default App;
