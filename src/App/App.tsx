import './App.css'
import Layout from '../Layout';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Auth from '../Auth/Auth';
import LoginForm from '../Forms/LoginForm';
import RegisterForm from '../Forms/RegisterForm';
import { Toast } from '@heroui/react';
import Notifcations from '../Notifications/Notification';
import Profile from '../Profile/Profile';
import Feed from '../Feed/Feed';
import AuthContextProvider from '../AuthContext';
import ProtectedAuthRoutes from '../ProtectedRoutes/ProtectedAuthRoutes';
import ProtectedUserRoutes from '../ProtectedRoutes/ProtectedUserRoutes';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import PostDetails from '../Post/PostDetails';
const queryClient = new QueryClient()
declare global {
  interface Window {
    __TANSTACK_QUERY_CLIENT__:
      import('@tanstack/query-core')
        .QueryClient
  }
}

window.__TANSTACK_QUERY_CLIENT__ = queryClient
const router = createBrowserRouter([
  {
    path: "/Social",
    element: <Layout/>,
    children : [
      {
        path : "",
        element : <Auth/>,
        children : [
          {
            path : "",
            element : <ProtectedUserRoutes/>,
            children : [
              {
            path : "/Social/Login",
            element : <LoginForm/>,
          },
          {
            path : "/Social/Register",
            element : <RegisterForm/>,
          }
            ]
          }
        ]
      },
      {
        path : "",
        element : <ProtectedAuthRoutes/>,
        children : [
          {
        path : "/Social/Notifications",
        element : <Notifcations/>,
      },
      {
        path : "/Social/Feed",
        element : <Feed/>,
        children : [
          {
            path : "/Social/Feed/:postId",
            element : <PostDetails/> 
          }
        ]
      },
      {
        path : "/Social/Profile/:profileid",
        element : <Profile/>
      }
        ]
      }
      
    ]
  }
]);
  
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <Toast.Provider/>
        <RouterProvider router={router}/>
      </AuthContextProvider>
    </QueryClientProvider>
  )
}

export default App
