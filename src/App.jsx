import { createHashRouter, RouterProvider } from 'react-router'
import routes from './routes/index.jsx'

const App = () => {
  const router = createHashRouter(routes);
  return <RouterProvider router={router} />
}

export default App
