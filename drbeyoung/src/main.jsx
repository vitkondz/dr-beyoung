import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { MantineProvider } from '@mantine/core';

import { Provider } from 'react-redux'
import { store } from './store/store.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';

import '@mantine/core/styles.css';
import '@mantine/tiptap/styles.css';

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <MantineProvider>
      <Provider store={store} >
        <AuthProvider>
          <App />
        </AuthProvider>
      </Provider>
    </MantineProvider>
  // </StrictMode>,
)
