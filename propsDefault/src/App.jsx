
import './App.css'
import {Child} from './Components/Child' ;

export const App = () => {



  return (
    <>
    <h1>hello</h1>
    <div style={{ display:'flex', gap: '10px'}}>
<Card name={'siraj'} age={25} email ={'siraj12@gmail.com'}/>
< Card name={'siraj'} age={25} />
< Card />
    </div>
    </>
  );
};

export default App
