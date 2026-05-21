import './App.css'
import { RouterProvider } from 'react-router-dom'
import router from './router'
import { ConfigProvider } from 'antd'

function App() {
  return (
    <ConfigProvider
    the
    >
      <RouterProvider router={router} />
    </ConfigProvider>
  )
}

export default App
