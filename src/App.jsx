import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Layout from "./pages/Layout";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Feed from "./pages/Feed";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Provider } from "react-redux";
import store from "./store/store";
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from "react-hot-toast";
import Confession from "./pages/Confession";
import PageNotFound from "./pages/PageNotFound";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <Navigate to="/feed" replace /> },
          { path: "feed", element: <Feed /> },
          { path: "feed/:confessionId", element: <Confession /> },
        ],
      },
      {
        path: "/login",
        element: <SignIn />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "*",
        element: <PageNotFound />,
      },
    ],
  },
]);

const queryClinet = new QueryClient();

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClinet}>
        <RouterProvider router={router}></RouterProvider>
      </QueryClientProvider>
      <Toaster />
    </Provider>
  );
}

export default App;
