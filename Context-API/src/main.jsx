import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// import {Context_provider} from "./context/ContextProvider.jsx"
import {CounterContext} from "./context/ContextProvider.jsx"
createRoot(document.getElementById('root')).render(
  // <Context_provider>
  //   <App />
  // </Context_provider>,
  <CounterContext>
    <App />
  </CounterContext>
)
