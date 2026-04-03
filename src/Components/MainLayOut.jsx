import { Outlet, useLocation } from "react-router";
import Footer from "./Footer";
import NavigationBar from "./NavigationBar";

const MainLayOut = () => {
  const location = useLocation();

  const hiddenNavFoot =
    location?.pathname == "/login" ||
    location?.pathname == "/register" ||
    location?.pathname === "/forgot-Password" ||
    location?.pathname === "/reset-Password" ||
    location?.pathname === "/VerifyOTPRegister";

  console.log(hiddenNavFoot);
const isDashboard=location.pathname.startsWith("/dashboard");
console.log(isDashboard , ' dashboard')

  return (
    <>

    {/* hide navbar on dashboard */}

      {!isDashboard && <header className={hiddenNavFoot && "hidden"}>

        <NavigationBar />

      </header>}

      <main className="container mx-auto ">
        <Outlet />
      </main>

      {!isDashboard && <footer className={hiddenNavFoot && "hidden"}>
        <Footer />
      </footer>}
    </>
  );
};

export default MainLayOut;
