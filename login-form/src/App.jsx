import { useState } from 'react'
import './App.css'

function App () {
     const [showPass,setShowPass] = useState(true);
     function inputtype() {
        return(
            showPass?'text':'password'
        );
     }
     function change() {
        setShowPass(!showPass);
     }
     function txt() {
        return(
        showPass?'Hide':'Show'
     );

     }

    return(
    <>
    <p>Hello! Welcome to my website</p>
    <div>
    <input
    placeholder = 'Email'
    />
    </div>
    <div className = 'pass'>
    <input 
    placeholder ='Password' 
    type = {inputtype()}
    
    />
    <button className = 'hideBtn'
    onClick= {change}
    >{txt()}</button>
    </div>
    <div >
        <button className = 'loginBtn'>Login</button>
        <button className = 'signupBtn'>SignUp</button>
    </div>
    </>
   );
   }     

export default App
