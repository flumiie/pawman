import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { ThemeProvider } from "@/components/theme-provider"
import { SidebarConfigProvider } from "@/contexts/sidebar-context"
import { Toaster } from "@/components/ui/toast"
import { RootLayout } from "@/components/router/root-layout"
import { routes, preloadPages } from "@/config/routes"
import { useEffect } from "react"
import { initGTM } from "@/utils/analytics"
import { AuthProvider } from "./components/auth-provider"

// Get basename from environment (for deployment) or use empty string for development
const basename = import.meta.env.VITE_BASENAME || ""

const router = createBrowserRouter(
  [
    {
      element: (
        <AuthProvider>
          <RootLayout />
        </AuthProvider>
      ),
      children: routes,
    },
  ],
  { basename }
)

function App() {
  // Initialize GTM on app load and warm every lazy page chunk
  useEffect(() => {
    initGTM()
    preloadPages()
  }, [])

  return (
    <div
      className="font-sans antialiased"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <SidebarConfigProvider>
          <Toaster>
            <RouterProvider router={router} />
          </Toaster>
        </SidebarConfigProvider>
      </ThemeProvider>
    </div>
  )
}

export default App
