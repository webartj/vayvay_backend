import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
    Settings,
    Megaphone,
    Database,
    CreditCard,
    Flag,
    Wallet,
    User,
} from "lucide-react";

import styles from "../../styles/SettingsLayout.module.css";
import { useDispatch } from "react-redux";
import { getSetting } from "../../store/settingSlice";
import { useEffect } from "react";

const navItems = [
    { path: "/settings", label: "Setting", icon: Settings },
    { path: "/settings/ads", label: "Ads Setting", icon: Megaphone },
    { path: "/settings/storage", label: "Storage", icon: Database },
    { path: "/settings/payment", label: "Payment", icon: CreditCard },
    { path: "/settings/reports", label: "Report Reasons", icon: Flag },
    { path: "/settings/currency", label: "Currency", icon: CreditCard },
    // { path: "/settings/withdraw", label: "Withdraw", icon: Wallet },
    { path: "/settings/profile", label: "Profile", icon: User },
];

const SettingsLayout = ({ children }) => {
    const router = useRouter();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getSetting());
    }, [dispatch]);

    return (
        <div className="userPage">
            <div className={styles.container}>
                {/* Header */}
                <header className={styles.header}>
                    <div className={styles.headerInner}>
                        <h1 className={styles.title}>Setting</h1>
                        <p className={styles.subtitle}>
                            Manage your application configuration and preferences
                        </p>
                    </div>
                </header>

                {/* Navigation */}
                <div className={styles.navWrapper}>
                    <div className={styles.navInner}>
                        <nav className={styles.nav}>
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = router.pathname === item.path;

                                return (
                                    <Link key={item.path} href={item.path} legacyBehavior>
                                        <a
                                            className={`${styles.navLink} ${isActive ? styles.active : ""
                                                }`}
                                        >
                                            <Icon size={16} />
                                            {item.label}
                                        </a>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </div>

                {/* Main Content */}
                <main className={styles.main}>{children}</main>
            </div>
        </div>
    );
};

export default SettingsLayout;