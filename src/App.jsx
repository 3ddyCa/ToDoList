import { useState } from 'react'
import './App.css'



function ToDo(){
  return <ul>
    <li>Installer un serveur nodejs</li>
    <li>Connecter la BDD avec le serveur</li>
    <li>Créer un affichage front end en SPA</li>
    <li>Mettre en place une API REST</li>
    <li>Gérer les requètes  formulaires</li>
  </ul>
}

function App(){
  const DATE = new Date()
  return <article>
    <h1>{DATE.toLocaleString()}</h1>
    < ToDo />
  </article>
}

export default App;
