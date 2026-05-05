import { useState } from 'react'
import './App.css'

const DATE = new Date()
const toDo = [{todo:"Installer un serveur nodejs",date:DATE.toLocaleString(),checked:false}, {todo:"Connecter la BDD avec le serveur",date:DATE.toLocaleString(),checked:false}, {todo:"Créer un affichage front end en SPA",date:DATE.toLocaleString(),checked:true}, {todo:"Créer une api rest",date:DATE.toLocaleString(),checked:false}]

function ToDo({Todo}){
{if(Todo.checked){ 
  const result = <del><li className="green" ><input type="checkbox" defaultChecked></input>Créé le {Todo.date} : {Todo.todo}</li></del> 
}else{  
  const result =<li  className="orange">Créé le {Todo.date} : {Todo.todo}</li>
}} 
  return result;
}

function ToDoTernaire({Todo}){
  return (Todo.checked? <del><li className="green" ><input type="checkbox" defaultChecked></input>Créé le {Todo.date} : {Todo.todo}</li></del> : <li  className="orange">Créé le {Todo.date} : {Todo.todo}</li>) 
}

function ToDoAnd({Todo}){
    const result = <del><li className="green" >{(Todo.checked != undefined && Todo.checked?<input type="checkbox" defaultChecked></input> : '')}Créé le {Todo.date} : {Todo.todo}</li></del> 
  return result;
}

function App(){
  return <article>
    <h1>{DATE.toLocaleString()}</h1>
    <ul>
      {toDo.map(task=>
        < ToDoAnd
          key={toDo.indexOf(task)} 
          Todo={task} 
        />
      )}
    </ul>
    
  </article>
}
//< ToDo date={DATE.toLocaleString()} Todo=">Mettre en place une API REST"/>
//< ToDo date={DATE.toLocaleString()} Todo="Gérer les requètes  formulaires"/>
export default App;
