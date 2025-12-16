import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {ThemeChanger} from "./component/ThemeChanger.jsx";
import {AntdThemeChanger} from "./component/AntdThemeChanger.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <ThemeChanger>
          <AntdThemeChanger>
            <App />
          </AntdThemeChanger>
      </ThemeChanger>
  </StrictMode>,
)
