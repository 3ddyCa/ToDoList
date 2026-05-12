import { useState } from 'react';

export function ToDo({Todo, heureRestante = 1}){
  const [heure, setHeure] = useState(heureRestante);
  function handleClick(value){
    switch(value){
      case "-" :
        if(heure > 0){
          setHeure(heure - 1);
        }
        break;
      case "+" :
        setHeure(heure + 1);
        break;
    }
  }
  return (Todo.checked? 
  <del><li className="green" ><button onClick={()=>handleClick("-")}>-</button><button onClick={()=>handleClick("+")}>+</button><input type="checkbox" defaultChecked></input>Créé le {Todo.date} : {Todo.todo} , temps restant {heure} heures</li></del> :  
  <li  className="orange" ><button onClick={()=>handleClick("-")}>-</button><button onClick={()=>handleClick("+")}>+</button> Créé le {Todo.date} : {Todo.todo} , temps restant {heure} heures</li>) ;
}


