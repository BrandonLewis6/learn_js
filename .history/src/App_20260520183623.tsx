import './App.css'
import { RouterProvider} from 'react-router-dom'
import router from './router'
import { ConfigProvider } from 'antd'

function App() {
  return (
    <ConfigProvider></ConfigProvider>
  <RouterProvider router={router}/>
  )
}

export default App
