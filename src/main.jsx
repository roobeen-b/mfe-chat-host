import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import { reduxStore } from "./store/store";
import LocalizationWrapper from "./LocalizationWrapper.jsx";
import { SocketProvider } from "socketProvider/SocketProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={reduxStore}>
      <LocalizationWrapper>
        <SocketProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </SocketProvider>
      </LocalizationWrapper>
    </Provider>
  </StrictMode>
);
