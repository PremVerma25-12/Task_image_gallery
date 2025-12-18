import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Gallery from "./Gallery"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/gallery" element={<Gallery />} />
        <Route path="*" element={<Navigate to="/gallery" />} />
      </Routes>
    </BrowserRouter>
  )
}
