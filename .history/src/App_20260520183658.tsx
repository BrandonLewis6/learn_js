import './App.css'
import { RouterProvider } from 'react-router-dom'
import router from './router'
import { ConfigProvider } from 'antd'

function App() {
  return (
    <ConfigProvider
    theme={{
      to
    }}
    >
      <RouterProvider router={router} />
    </ConfigProvider>
  )
}

export default App
