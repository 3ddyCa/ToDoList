

export function Form({onSubmit}){
  function handleChange(ev){
    console.log("Changement sur : ",ev.target.tagName);
  }
  return <form onSubmit={onSubmit}>
    <input type="text" placeholder="La Todo" onChange={(event)=>handleChange(event)}></input>
    <input type="text" placeholder="La Date" onChange={(event)=>handleChange(event)}></input>
    <input type="submit" ></input>
  </form>
}