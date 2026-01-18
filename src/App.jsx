import { Provider } from "react-redux"
import Body from "./components/Body"
import Head from "./components/Head"
import store from "./utils/store"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainContainer from "./components/MainContainer"
import VideoContainer from "./components/VideoContainer"

const router = createBrowserRouter([{
  path: '/',
  element: <Body />,
  children: [
    {
      path: "/",
      element: <MainContainer />
    },
    {
      path: "/watch",
      element: <VideoContainer />
    },

  ]
}])
const App = () => {
  return (
    <Provider store={store}>
      <div >
        <Head />
        <RouterProvider router={router} />
      </div>
    </Provider>
  )
}

export default App
