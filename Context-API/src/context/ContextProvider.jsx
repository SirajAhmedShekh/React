// import { createContext, useState } from 'react'



// export const CreateContexts = createContext(null);

// export const Context_provider = ({ children }) => {
  // const [count, setCount] = useState(0);
  
  
  //   return (
    //     <CreateContexts.Provider value={{count, setCount}}>{children}</CreateContexts.Provider >
    //   )
    // }
    
    
    
    
    
    import {createContext, useState, children } from "react";

export const ContextCreate = createContext(null);

export const CounterContext = ({children}) => {

  const [count, setCount] = useState(0);
  const [dummy, setDummy] = useState(0)

return (
  <ContextCreate.Provider value={{count, setCount, dummy, setDummy}}>
    {children}
  </ContextCreate.Provider>
)
}