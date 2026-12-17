import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import Header1 from "./components/header/Header1"
import Header2 from "./components/header/header2"
import Header3 from "./components/header/header3"
import { ColorModeContext, useMode } from "./theme";
import Hero from "./components/hero/Hero";
import Main from "./components/main/Main";
import Footer from "./components/footer/Footer";
import ScrollToTop from "./components/scroll/ScrollToTop";
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import CartPage from "./page/CartPage";



function App() {

  const [theme, colorMode] = useMode();

  return (
    <BrowserRouter basename="/ecommerce-frontend">
        <ColorModeContext.Provider value={colorMode}>

      <ThemeProvider theme={theme}>

        <CssBaseline />

          <Header1 />
          <Header2  />
          
          <Header3 />

          <Routes>
            <Route path="/" element={
            <Box sx={{bgcolor: theme.palette.bg.main}}>

            <Hero /> 
            <Main />
          </Box>
            }
          />
          
            <Route path="/cart" element={<CartPage />} />
          </Routes>


          <Footer />

          <ScrollToTop />

      </ThemeProvider>

    </ColorModeContext.Provider>

    </BrowserRouter>
  )
}

export default App;
