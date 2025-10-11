import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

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
  Test,
  VerifyEmail,
  Landing,
  ResetPasswordCodeConfirm,
} from "./pages";
import { action as RegisterAction } from "./pages/registerWithData";
import { action as LoginAction } from "./pages/login";
import { action as ResetPasswordAction } from "./pages/resetPasswordCode";

// import { loader as LandingLoader } from "./pages/landing";

const router = createBrowserRouter(
  [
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
      path: "/",
      element: <Landing />,
      // loader: LandingLoader,
    },
    // {
    //   path: "/register",
    //   element: <Register />,
    // },
    {
      path: "/register",
      element: <RegisterWithData />,
      action: RegisterAction,
    },
    {
      path: "/register-with-link",
      element: <RegisterWithMagicLink />,
    },
    {
      path: "/login",
      element: <Login />,
      action: LoginAction,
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
      path: "/reset-password-code-confirm/:code",
      element: <ResetPasswordCodeConfirm />,
    },
    {
      path: "/reset-password-code/:code",
      element: <ResetPasswordCode />,
      action: ResetPasswordCode,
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
      path: "/verify-email",
      element: <VerifyEmail />,
    },
    {
      path: "/test",
      element: <Test />,
    },
  ],
  {
    future: {
      v7_partialHydration: true,
    },
  }
);

const App = () => {
  return <RouterProvider router={router} />;
};
export default App;
