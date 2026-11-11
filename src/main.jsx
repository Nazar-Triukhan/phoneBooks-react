import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ContactProvider } from './ContactContext.jsx'
import { PersistGate } from 'redux-persist/es/integration/react'
import { persistor } from './redux/store.js'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'

createRoot(document.getElementById('root')).render(

  <StrictMode>

      <Provider store={store}>

        <PersistGate loading={null} persistor={persistor}>
                    <ContactProvider>
           <App />
           </ContactProvider>
        </PersistGate>


      </Provider>
  </StrictMode>,
)
