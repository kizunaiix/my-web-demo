import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes"

export default [
  layout("routes/app-shell.tsx", [
    index("routes/home.tsx"),
    route("playground", "routes/playground.tsx"),
    route("todos", "routes/todos.tsx"),
  ]),
] satisfies RouteConfig
