import { RouterProvider } from "react-router-dom";
import Routes from "./routes/Routes";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Toaster } from "sonner";
import theme from "./theme/theme";
import { Provider } from "react-redux";
import store from "./store/store";
import AuthChecker from "./components/AuthChecker";

const App = () => {
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Toaster position="top-right" richColors />
        <Provider store={store}>
          <AuthChecker/>
          <RouterProvider router={Routes} />
        </Provider>
      </ThemeProvider>
    </>
  );
};

export default App;
