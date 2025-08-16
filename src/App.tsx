import { createTheme, ThemeProvider } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/home/HomePage";

const theme = createTheme({
  palette: {
    text: { primary: "#121826", secondary: "#364153" },
  },
});

function App() {
  return (
    // <Box>
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/:uniqueId" element={<HomePage />} />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
    //  </Box>
  );
}

export default App;
