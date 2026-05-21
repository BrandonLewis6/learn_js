import './App.css'
import { RouterProvider } from 'react-router-dom'
import router from './router'
import { ConfigProvider } from 'antd'

function App() {
  return (
    <ConfigProvider>
      th
      <RouterProvider router={router} />
    </ConfigProvider>
  )
}

export default App
