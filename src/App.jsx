import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./pages/Home";
import { Contact } from "./pages/Contact";
import { AppLayout } from './components/layout/AppLayout';
import { About } from "./pages/About";
import { Login } from "./pages/Login";




const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      
    ],
  },
]);



const App = () => {

    

  return (
    
    <RouterProvider router={router}/>

  )
};

export default App;
