import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import { installFrameGuard } from '@/lib/security'
import '@/index.css'

installFrameGuard()

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
