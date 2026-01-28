import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux';

import { myOwnStore } from './App/Store.js';
import { App } from './App.jsx';


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store={myOwnStore}>
      <App />
    </Provider>
  </BrowserRouter>
);