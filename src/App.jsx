import AppRoutes from "./routes/AppRoutes";
import ScrollToTop from "./components/common/ScrollToTop";
import { Toaster } from "react-hot-toast";
import CustomCursor from "./components/common/CustomCursor";

export default function App() {
  return (
    <>
    {/* <CustomCursor/> */}
    <Toaster
  position="top-center"
  toastOptions={{
    style: {
      borderRadius: "3px",
      padding: "12px 16px",
      background: "white",
      color: "black",
      border: "1px solid black",
    },
  }}
/>

      <ScrollToTop />
      <AppRoutes />
    </>
  );
}
