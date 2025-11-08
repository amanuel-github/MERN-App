import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { Global, css } from '@emotion/react'
import App from './App'
import store from './store'

const globalStyles = css`
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, system-ui, Arial, sans-serif; background: #f7fafc; color: #0f172a; }
  #root { padding: 16px; max-width: 1100px; margin: 0 auto; }
`

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <Global styles={globalStyles} />
      <App />
    </Provider>
  </React.StrictMode>
)
