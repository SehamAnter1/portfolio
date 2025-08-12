import React, {Suspense} from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./assets/styles/main/global.css";
import "./assets/styles/main/design_system.css";
import "./i18next.js";
import Loader from "./app/components/Loader.jsx";
import {PrimeReactProvider} from "primereact/api";
import "primereact/resources/themes/saga-orange/theme.css";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {AuthProvider} from "./app/Context/AuthContext.jsx";
import { DarkModeProvider } from "./app/Context/Dark_Mode_Provider.jsx";

// Loader
const loadingMarkup = <Loader />;
ReactDOM.createRoot(document.getElementById("root")).render(
    <Suspense fallback={loadingMarkup}>
        <React.StrictMode>
            <PrimeReactProvider>
                <DarkModeProvider>
                    <AuthProvider>
                        <App />
                    </AuthProvider>
                </DarkModeProvider>
                <ToastContainer autoClose={4000} />
            </PrimeReactProvider>
        </React.StrictMode>
    </Suspense>
);
