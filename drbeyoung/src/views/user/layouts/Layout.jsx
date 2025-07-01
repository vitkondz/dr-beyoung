import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { Space } from "@mantine/core";

export default function Layout() {
  return (
    <div>
      <Header />
      {/* <Space h="xl" />
      <Space h="xl" /> */}
      <Outlet />
      <Footer />
    </div>
  );
}