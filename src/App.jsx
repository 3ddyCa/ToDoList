import { useState } from 'react'
import { ToDo } from './ToDo.jsx';
import { Form } from './Form.jsx';

import './App.css'

const DATE = new Date()
const toDo = [{todo:"Installer un serveur nodejs",categorie:"backend",date:DATE.toLocaleString(),checked:true}, {todo:"Connecter la BDD avec le serveur",categorie:"backend",date:DATE.toLocaleString(),checked:false}, {todo:"Créer un affichage front end en SPA",categorie:"frontend",date:DATE.toLocaleString(),checked:false},{todo:"Créer un gestionnaire de devis",categorie:"frontend",date:DATE.toLocaleString(),checked:false}, {todo:"Créer une api rest",categorie:"backend",date:DATE.toLocaleString(),checked:false}]

function App(){
  const categories = ["backend","frontend"];
  const [backend, setBE_cat] = useState(true);
  const [frontend, setFE_cat] = useState(true);
  
  function handleSubmit(ev){
    ev.preventDefault();
    const INPUTS = document.querySelectorAll('input[type="text"]');
    console.log(INPUTS);
    INPUTS.forEach((item)=>{
      console.log(item.value);
    })
  }


  const TODOLIST = toDo.filter((task)=>{if(task.categorie == "backend" && backend){return true}else if(task.categorie == "frontend" && frontend ==true){return true}return false });
  {console.log(TODOLIST)}
  return <article>
    <h1>{DATE.toLocaleString()}</h1>
    <section>
     <label htmlFor={categories[1]}>back-end</label> 
    <input 
    id={categories[1]}
    type="checkbox"
    value={categories[1]}
    onChange={()=>setFE_cat(!frontend)}
    defaultChecked
    ></input>
    <label htmlFor={categories[0]}>back-end</label> 
    <input 
    id={categories[0]}
    type="checkbox"
    value={categories[0]}
    onChange={()=>setBE_cat(!backend)}
    defaultChecked
    ></input>
    </section>
    <ul>
      {TODOLIST.map(task=>
        < ToDo
        
          key={toDo.indexOf(task)} 
          Todo={task} 
          heureRestante={1}
        />
      )}
    </ul>
    < Form onSubmit={(event)=>handleSubmit(event)} />
  </article>
}


//< ToDo date={DATE.toLocaleString()} Todo=">Mettre en place une API REST"/>
//< ToDo date={DATE.toLocaleString()} Todo="Gérer les requètes  formulaires"/>
export default App;
