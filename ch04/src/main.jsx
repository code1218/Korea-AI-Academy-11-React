import { createRoot } from 'react-dom/client'
import App, { App2 as Div, App3 } from './App'

createRoot(document.getElementById('root')).render(<div>
  <App />
  <Div />
  <App3 />
</div>)
