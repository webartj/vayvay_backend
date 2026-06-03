"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";
import { adminProfileGet } from "../../store/adminSlice";
import MenuIcon from "@mui/icons-material/Menu";
import { projectName } from "@/util/config";
import Male from "@/assets/images/defaultImage.png";
import NotificationLinear from "@/assets/icons/NotificationLinear";
import NotificationDialogue from "@/component/notification/NotificationDialogue";
import { openDialog } from "@/store/dialogueSlice";

const Navbar = () => {
  const [showImage, setShowImage] = useState();
  const [loginType, setLoginType] = useState();
  const dispatch = useDispatch();
  const getAdminData =
    typeof window !== "undefined" &&
    JSON.parse(sessionStorage.getItem("admin_"));

  const { admin } = useSelector((state) => state.admin);
  const { dialogueType } = useSelector((state) => state.dialogue);
  const [isMounted, setIsMounted] = useState(false);


  useEffect(() => {
    if (typeof window !== "undefined") {
      const type = sessionStorage.getItem("loginType");
      setLoginType(type);
    }
  }, []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const getAdminIn =
    typeof window !== "undefined" &&
    JSON.parse(sessionStorage.getItem("admin_"));
  const [adminData, setAdminData] = useState({});

  useEffect(() => {
    if (getAdminIn) {
      setAdminData(getAdminIn);
    }
  }, []);

  useEffect(() => {
    dispatch(adminProfileGet());
  }, [dispatch]);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      {dialogueType === "notification" && <NotificationDialogue />}
      <div className="mainNavbar webNav me-4">
        <div className="row">
          <div className="navBox ">
            <div style={{ padding: "0px 20px" }}>
              <div
                className="navBar boxBetween px-4 "
                style={{ padding: "10px 0px" }}
              >
                <div className="navToggle " id={"toggle"}>
                  <MenuIcon />
                </div>
                {/* <div className=""></div> */}
                <div className="col-4 logo-show-nav">
                  <div className="sideBarLogo boxCenter">
                    <Link
                      href={"/dashboard"}
                      className="d-flex align-items-center"
                    >
                      <img src="/images/mainLogo.png" alt="logo" width={40} />
                      <span className="fs-3 fw-bold">{projectName}</span>
                    </Link>
                  </div>
                </div>
                <div className="col-7">
                  <div className="navIcons d-flex align-items-center justify-content-end">
                    <div
                      className="pe-4 cursor"
                      style={{
                        backgroundColor: "inherit",
                        position: "relative",
                      }}
                    ></div>
                    <div
                      className="pe-4 ml-1"
                      style={{ backgroundColor: "inherit", marginLeft: "10px" }}
                    >
                      <span
                        style={{
                          cursor: "pointer",
                          fontSize: "16px",
                          textTransform: "capitalize",
                        }}
                      >
                        {adminData ? adminData?.name : "admin"}
                      </span>
                    </div>
                    {loginType !== "staff" && (
                      <div className="cursor">
                        <Link
                          href="/settings/profile"
                          style={{ backgroundColor: "inherit" }}
                        >
                          <img
                            src={admin?.image || "/images/defaultImage.png"}
                            alt="Image"
                            width={40}
                            height={40}
                            style={{
                              borderRadius: "5px",
                              border: "1px solid white",
                              objectFit: "cover",
                            }}
                            className="cursor"
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
