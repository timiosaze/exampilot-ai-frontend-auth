import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  Login,
  LoginWithPassword,
  LoginWithCode,
  Register,
  ResetPassword,
  ResetPasswordCode,
  ResetWithEmail,
  RegisterWithData,
  RegisterWithMagicLink,
  ResetPasswordConfirm,
  Test,
} from "./pages";

const router = createBrowserRouter([
  // {
  //   path: "/",
  //   element: <HomeLayout />,
  //   errorElement: <ErrorLayout />,
  //   children: [
  //     {
  //       index: true,
  //       element: <Landing />,
  //     },
  //   ],
  // },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/register-with-data",
    element: <RegisterWithData />,
  },
  {
    path: "/register-with-link",
    element: <RegisterWithMagicLink />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/login-with-code",
    element: <LoginWithCode />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "/reset-password-code",
    element: <ResetPasswordCode />,
  },
  {
    path: "/reset-password-confirm",
    element: <ResetPasswordConfirm />,
  },
  {
    path: "/reset-with-email",
    element: <ResetWithEmail />,
  },
  {
    path: "/login-with-password",
    element: <LoginWithPassword />,
  },
  {
    path: "/test",
    element: <Test />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};
export default App;
