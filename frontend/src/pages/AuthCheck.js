"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setHydrate } from "../store/adminSlice";
import { getAllLanguages } from "../store/languageSlice";

const AuthCheck = ({ children }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [isLanguageFetched, setIsLanguageFetched] = useState(false);

  useEffect(() => {
    if (!router.isReady) return;

    let isAuth = false;
    let admin = {};
    let permissions = [];

    try {
      isAuth = sessionStorage.getItem("isAuth") === "true";
      admin = JSON.parse(sessionStorage.getItem("admin_")) || {};
      permissions = JSON.parse(sessionStorage.getItem("permissions")) || [];
    } catch (err) {
      console.error("Session parse error:", err);
    }

    const loginType = sessionStorage.getItem("loginType") || "admin";

    // ✅ Redux hydrate
    dispatch(setHydrate({ isAuth, admin, loginType, permissions }));

    if (isAuth && !isLanguageFetched) {
      dispatch(getAllLanguages({ start: 1, limit: 10 }));
      setIsLanguageFetched(true);
    }

    // ✅ Public route allowed
    if (router.pathname === "/share" || router.pathname === "/forgotPassword") {
      setLoading(false);
      return;
    }

    // ✅ Auth logic
    if (isAuth) {
      if (router.pathname === "/" || router.pathname === "/login") {
        router.replace("/overview");
      } else {
        setLoading(false);
      }
    } else {
      if (router.pathname !== "/" && router.pathname !== "/login") {
        router.replace("/");
      } else {
        setLoading(false);
      }
    }
  }, [router.isReady, router.pathname, dispatch]);

  // ✅ Prevent flicker
  if (loading) return null;

  return <>{children}</>;
};

export default AuthCheck;