import React from "react";
import { RouterProvider } from "react-router";
import { routes } from "./auth.routes";
import './features/shared/globle.scss'
import { Authprovider } from "./features/auth/auth.context";
import { PostContextprovider } from "./features/posts/post.context";

const App = () => {
  return (
    <Authprovider>
      <PostContextprovider>

        <RouterProvider router={routes} />
      </PostContextprovider>
    </Authprovider>
  )
};

export default App;