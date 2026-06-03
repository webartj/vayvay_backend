"use client";
import Logo from "../../assets/images/mainLogo.png";

import { warning } from "@/util/Alert";
import { projectName } from "@/util/config";
import axios from "axios";
import $ from "jquery";
import Image from "next/image";
import Link from "next/link";
import swal from "sweetalert";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkPermission } from "../../util/permissionHelper";
import { logoutApi } from "../../store/adminSlice";

import { CgProfile } from "react-icons/cg";
import { FaListUl, FaRegUser } from "react-icons/fa";
import { FiSettings } from "react-icons/fi";
import { MdOutlineMovieFilter } from "react-icons/md";
import {
    RiHistoryFill,
    RiLogoutBoxRLine,
    RiVipCrownLine
} from "react-icons/ri";
import { TbAward, TbClipboardList, TbCoinRupee, TbMovie } from "react-icons/tb";
import DownArrow from "../../assets/icons/DownArrow.svg";
import "../../assets/js/custom";
import Navigator from "../../extra/Navigator";
import { IconAward, IconClipboardData, IconCoinRupee, IconCoins, IconDeviceTvOld, IconHistory, IconLayoutDashboard, IconLanguage, IconLogout, IconLogout2, IconMovie, IconSettings, IconSlideshow, IconUserCircle, IconUsers, IconVideo, IconVip, IconPresentationAnalytics, IconPlaylist, IconCash, IconBrandFeedly, IconUserPentagon, IconPhotoVideo, IconUser, IconShieldLock, IconAlphabetArabic , IconUserShield } from '@tabler/icons-react'

const Sidebar = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { admin, loginType, permissions } = useSelector((state) => state.admin);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

     useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 768px)");
        if (mediaQuery?.matches) {
            $(".sideBar.mobSidebar").removeClass("mobSidebar");
            $(".sideBar").addClass("webSidebar");
        }
        $(".mobSidebar-bg").removeClass("responsive-bg");
    }, []);

    const isAllowed = (moduleName) => {
        return checkPermission(admin, loginType, permissions, moduleName);
    };

    if (!isMounted) {
        return null;
    }

    const handleLogout = (e) => {
        e?.preventDefault();
        handleCloseFunction();

        swal({
            title: "Are You Sure!",
            text: "You want to Logout!",
            icon: "warning",
            buttons: {
                cancel: true,
                confirm: "Logout",
            },
            dangerMode: true,
        }).then((logout) => {
            if (logout) {
                dispatch(logoutApi());
                axios.defaults.headers.common["Authorization"] = "";
                router.push("/", { scroll: true });
            }
        }).catch((err) => console.log(err));
    };

    const handleCloseFunction = () => {
        let dialogueData_ = {
            dialogue: false,
        };
        localStorage.setItem("dialogueData", JSON.stringify(dialogueData_));
        localStorage.removeItem("multiButton");
    };

    const navBarArray = [
        {
            name: "Overview",
            path: "/overview",
            navSVG: <IconPresentationAnalytics className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
    ]


    const userManagement = [
        {
            name: "User Analytics",
            path: "/userAnalytics",
            navSVG: <IconUserPentagon className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "User Management",
            path: ["/user", "/viewProfile", "/viewProfileHistory"],
            navSVG: <IconUsers className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
    ].filter((item) => isAllowed(item.module || item.name));



    const administrativeManagement = [
        {
            name: "App Language",
            path: "/language",
            navSVG: <IconLanguage className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Web Series Language",
            path: "/webSeriesLanguage",
            navSVG: <IconAlphabetArabic className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
    ].filter((item) => isAllowed(item.module || item.name));

    const rewardManagement = [
        {
            name: "Reward",
            path: "/reward",
            navSVG: <IconAward className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
    ].filter((item) => isAllowed(item.module || item.name));


    const adminAnalytics = [
        {
            name: "Monetization",
            path: "/monetization",
            navSVG: <IconCash className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Coins Economy",
            path: "/coinsEconomy",
            navSVG: <IconBrandFeedly className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Series Analytics",
            path: ["/seriesAnalytics", "/episodes"],
            navSVG: <IconPlaylist className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Episode Analytics",
            path: "/episodeAnalytics",
            navSVG: <IconPhotoVideo className="cursorPointer" />,
            onClick: handleCloseFunction,
        },

    ].filter((item) => isAllowed(item.module || item.name));


    const generalArray = [
        {
            name: "Setting",
            path: ["/settings", "/settings/ads", "/settings/storage", "/settings/payment", "/settings/reports", "/settings/currency", "/settings/profile"],
            navSVG: <IconSettings className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Log Out",
            navSVG: <IconLogout2 />,
            onClick: handleLogout,
        },
    ].filter((item) => {
        if (item.name === "Setting") return isAllowed("Setting");
        return true;
    });

    const filmArray = [
        {
            name: "Film Category",
            path: "/filmCategory",
            navSVG: <IconMovie className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Film List",
            path: ["/filmList", "/ViewShortVideo", "/dramalist"],
            navSVG: <IconClipboardData className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Episode List",
            path: "/episodeList",
            navSVG: <IconVideo className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Content",
            path: "/content",
            navSVG: <IconDeviceTvOld className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
    ].filter((item) => isAllowed(item.module || item.name));

    const packageArray = [
        {
            name: "Coin Plan",
            path: "/coinPlan",
            navSVG: <IconCoins className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "VIP Plan",
            path: "/vipPlan",
            navSVG: <IconVip className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Order History",
            path: ["/orderHistory", "/coinPlanHistory"],
            navSVG: <IconHistory className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
    ].filter((item) => isAllowed(item.module || item.name));


    const staffArray = [
        {
            name: "Access Role",
            module: "Role",
            path: "/roles",
            navSVG: <IconShieldLock className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
        {
            name: "Staff",
            module: "Staff List",
            path: "/staff",
            navSVG: <IconUserShield className="cursorPointer" />,
            onClick: handleCloseFunction,
        },
    ].filter((item) => isAllowed(item.module || item.name));




    return (
        <>
            <div className="mainSidebar">
                <div className="sideBar webSidebar">
                    <div className="sideBarLogo">
                        <Link
                            href="/dashboard"
                            className="d-flex align-items-center cursor-pointer"
                        >
                            <img
                                src={'/images/mainLogo.png'}
                                alt="logo"
                                width={35}
                                height={35}
                            />
                            <span
                                className="fs-3 fw-bold"
                                style={{ color: "#e83a57" }}
                            >
                                {projectName}
                            </span>
                        </Link>
                    </div>
                    {/* ======= Navigation =======  */}
                    <div className="navigation">
                        {navBarArray?.length > 0 && (
                            <>
                                <p className="sideBarTitle">Dashboard</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {navBarArray.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}

                        {userManagement?.length > 0 && (
                            <>
                                <p className="sideBarTitle">User</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {userManagement.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}

                        {adminAnalytics?.length > 0 && (
                            <>
                                <p className="sideBarTitle">Admin Analytics</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {adminAnalytics.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}

                        {filmArray?.length > 0 && (
                            <>
                                <p className="sideBarTitle">Film Management</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {filmArray.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}

                        {staffArray?.length > 0 && (
                            <>
                                <p className="sideBarTitle">Staff Management</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {staffArray.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}

                        {administrativeManagement?.length > 0 && (
                            <>
                                <p className="sideBarTitle">Language Management</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {administrativeManagement.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}

                        {rewardManagement?.length > 0 && (
                            <>
                                <p className="sideBarTitle">Reward Management</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {rewardManagement.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}

                        {packageArray?.length > 0 && (
                            <>
                                <p className="sideBarTitle">Package</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {packageArray.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}

                        {generalArray?.length > 0 && (
                            <>
                                <p className="sideBarTitle">System</p>
                                <nav style={{ borderRadius: "10px", color: "#997CFA" }}>
                                    {generalArray.map((res, index) => (
                                        <Navigator
                                            key={index}
                                            name={res?.name}
                                            path={res?.path}
                                            path2={res?.path2}
                                            navIcon={res?.navIcon}
                                            navIconImg={res?.navIconImg}
                                            navSVG={res?.navSVG}
                                            onClick={res?.onClick}
                                        >
                                            {res?.subMenu?.map((subMenu, subIndex) => (
                                                <Navigator
                                                    key={subIndex}
                                                    subName={subMenu.subName}
                                                    subPath={subMenu.subPath}
                                                    subPath2={subMenu.subPath2}
                                                    onClick={subMenu.onClick}
                                                />
                                            ))}
                                        </Navigator>
                                    ))}
                                </nav>
                            </>
                        )}




                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;

export const SidebarScript = (props) => {
    useEffect(() => {
        const handleClick = (event) => {
            const target = $(event.currentTarget);
            const submenu = target.next(".subMenu");

            $(".subMenu").not(submenu).slideUp();
            submenu.slideToggle();

            // Toggle rotation class on the clicked icon
            target.children("i").toggleClass("rotate90");

            // Remove rotation class from other icons
            $(".mainMenu > li > a > i")
                .not(target.children("i"))
                .removeClass("rotate90");
        };

        const handleToggle = () => {
            $(".mainNavbar").toggleClass("mobNav webNav");
            $(".sideBar").toggleClass("mobSidebar webSidebar");
            $(".comShow").toggleClass("mobCom webCom");
            $(".sideBarTitle").toggleClass("hidden");
            $(".sideBarLogo a").toggleClass("justify-content-center");

            $(".sideBar").toggleClass("collapsed");

            // $(".mobSidebar-bg").toggleClass("responsive-bg ");
            $(".mainAdmin").toggleClass("mobAdmin");
            $(".fa-angle-right").toggleClass("rotated toggleIcon");

            var checkClass = $(".sideBar").hasClass("mobSidebar");
            if (checkClass) {
                var mobSidebarBg = document.querySelector(".mobSidebar-bg");
                mobSidebarBg && mobSidebarBg.classList.add("responsive-bg");
            } else {
                $(".mobSidebar-bg").removeClass("responsive-bg");
            }
        };
        $(".subMenu").hide();
        $(".mainMenu > li > a").on("click", handleClick);
        $(".navToggle").on("click", handleToggle);

        return () => {
            $(".mainMenu > li > a").off("click", handleClick);
            $(".navToggle").off("click", handleToggle);
        };
    }, []);

    return null;
};
