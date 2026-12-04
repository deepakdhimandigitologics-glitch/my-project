import { useState, useEffect } from 'react'
import useToggle from './components/My-custom-hook';


function App() {
 

  const[show, toggle] = useToggle();
  


return(
  <>
    <button onClick={toggle}>{show? "Hide" : "Show"}</button>
    {show && <p>Hello</p>}
  </>
)


}
export default App
