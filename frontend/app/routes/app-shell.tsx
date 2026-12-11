import { Outlet } from "react-router"
import { Layout } from "~/components/layout/Layout"

export default function AppShell() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  )
}
