import { Outlet } from "react-router";
import { HomeHeader } from "./ui/HomeHeader";

const Shoplayout = () => {
  return <>
    <HomeHeader />
    <Outlet></Outlet>
  </>
}

export default Shoplayout;