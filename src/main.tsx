import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Route, Routes } from "react-router"

import "./index.css"
import Home from "./home.tsx"
import Geog560AnnoBib from "./projects/geog560-annobib.tsx"
import EroadedWatersheds from "./projects/eroaded-watersheds.tsx"
import PageNotFound from "./page-not-found.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />

          <Route path="projects">
            <Route path="geog-560-annotated-bibliography" element={<Geog560AnnoBib />} />
            <Route path="eroaded-watersheds" element={<EroadedWatersheds />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
)
