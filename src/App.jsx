import { useState } from "react";
function App()
{
const [count,setCount] = useState(0)  
const [timerId,setTimerId] = useState(null)
let a;
function start()
{
    if (timerId) {
        return; 
    }
    a= setInterval(() => {
 
        setCount(p=>p+1);
    }, 1000);
   setTimerId(a);
   
} 
function stop(){
   
        
        clearInterval(timerId);
        setTimerId(null);
        
    

}
function reset()
{
    setCount(0);
    if (timerId) {
        clearInterval(timerId);
        setTimerId(null);
    }   
} 
return (

    <>
    <h1 style={{ color: 'blue' ,marginLeft: '50px' }}>{count}</h1>
    <button onClick={start}>Start</button>
    <button onClick={stop}>Stop</button>
    <button onClick={reset}>Reset</button>
    </>

)

}


export default App