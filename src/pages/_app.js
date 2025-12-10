import { store } from "@/redux/store";
import "@/styles/globals.css";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";

export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: 'linear-gradient(to right, #00b09b, #96c93d)',
            color: 'white',
          },
        }}
      />
      <Component {...pageProps} />
    </Provider>
  );
}
