import {createBrowserRouter} from 'react-router'
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'
import Feed from './features/posts/Pages/Feed'
import Createpost from './features/posts/Pages/Createpost'


export let routes = createBrowserRouter([
    {
        path:'/login',
        element :<Login />
    },
    {
         path:'/register',
        element :<Register />
    },
    {
        path:'/',
        element:<Feed />
    },
    {
        path:'/create-post',
        element: <Createpost />
    }
])