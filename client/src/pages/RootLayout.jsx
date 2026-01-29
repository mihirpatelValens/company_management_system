import Navigation from "../components/common/Navigation";
import { Outlet } from "react-router";
import "react-toastify/dist/ReactToastify.css"; // Essential styles
import { ToastContainer } from "react-toastify";

const RootLayout = () => {
  return (
    <div>
      <Navigation />
      <Outlet />

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}        
        theme="light"
      />
    </div>
  );
};

export default RootLayout;
