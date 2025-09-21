import { lazy } from "react";

export const routes = {
  public: [
    {
      path: "/",
      component: lazy(() => import("../components/layout/Auth/Login.jsx")),
    },
    {
      path: "/default",
      component: lazy(() => import("../pages/Dashboard/Dashboard.jsx")),
    },
    {
      path: "/order-list",
      component: lazy(() => import("../pages/Orders/Orders.jsx")),
    },
  ],
  protected: [],
  notFound: {
    path: "*",
    component: lazy(() => import("../components/common/Loading/NotFound.jsx")),
  },
};
