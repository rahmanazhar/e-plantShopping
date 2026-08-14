import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { HashRouter } from 'react-router-dom'

import store from './store.js'
import App from './App.jsx'
import './index.css'

/*
 * HashRouter, not BrowserRouter.
 *
 * GitHub Pages is a static file host with no rewrite rules, so a request for
 * /ParadiseNurseryReact/cart would be answered with a 404 instead of index.html.
 * Hash routing keeps the whole route in the URL fragment (#/cart), which the
 * server never sees, so deep links and hard refreshes always work.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>
  </StrictMode>,
)
