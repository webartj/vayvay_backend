"use client";
import { useCallback, useEffect, useRef } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import NoLanguageModal from "../language/NoLanguageModal";

const RootLayout = ({ children }) => {
  const router = useRouter();
  const { isAuth } = useSelector((state) => state.admin);
  const { totalLanguages, isLoading, isFetched } = useSelector((state) => state.language);

  const showNoLanguageModal =
    isAuth &&
    isFetched &&
    !isLoading &&
    totalLanguages === 0 &&
    router.pathname !== "/language";

  return (
    <div className="mainContainer d-flex w-100">
      <div className="containerLeft">
        <Sidebar />
      </div>
      <div className="containerRight w-100 ">
        <Navbar />
        <div className="mainAdmin ml-4">
          <div className="mobSidebar-bg  d-none"></div>
          <main className="comShow">{children}</main>
        </div>
      </div>
      <NoLanguageModal open={showNoLanguageModal} />
    </div>
  );
};

export default RootLayout;
