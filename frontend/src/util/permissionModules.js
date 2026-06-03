import {
    IconUserPentagon,
    IconUsers,
    IconCash,
    IconBrandFeedly,
    IconPlaylist,
    IconPhotoVideo,
    IconMovie,
    IconClipboardData,
    IconVideo,
    IconDeviceTvOld,
    IconAward,
    IconLanguage,
    IconCoins,
    IconVip,
    IconHistory,
    IconSettings,
    IconAlphabetArabic,
    IconShieldLock,
    IconUserShield
} from '@tabler/icons-react';

export const permissionModules = [
    {
        section: "USER MANAGEMENT",
        modules: [
            { name: "User Analytics", icon: <IconUserPentagon /> },
            { name: "User Management", icon: <IconUsers /> },
        ]
    },
    // {
    //     section: "STAFF MANAGEMENT",
    //     modules: [
    //         { name: "Staff Management", icon: <IconUserShield /> },
    //         { name: "Access Role", icon: <IconShieldLock /> },
    //     ]
    // },
    {
        section: "ADMIN ANALYTICS",
        modules: [
            { name: "Monetization", icon: <IconCash /> },
            { name: "Coins Economy", icon: <IconBrandFeedly /> },
            { name: "Series Analytics", icon: <IconPlaylist /> },
            { name: "Episode Analytics", icon: <IconPhotoVideo /> },
        ]
    },
    {
        section: "FILM MANAGEMENT",
        modules: [
            { name: "Film Category", icon: <IconMovie /> },
            { name: "Film List", icon: <IconClipboardData /> },
            { name: "Episode List", icon: <IconVideo /> },
            { name: "Content", icon: <IconDeviceTvOld /> },
        ]
    },

    {
        section: "LANGUAGE MANAGEMENT",
        modules: [
            { name: "App Language", icon: <IconLanguage /> },
            { name: "Web Series Language", icon: <IconAlphabetArabic /> },
        ]
    },
    {
        section: "REWARD MANAGEMENT",
        modules: [
            { name: "Reward", icon: <IconAward /> },
        ]
    },
    {
        section: "PACKAGE MANAGEMENT",
        modules: [
            { name: "Coin Plan", icon: <IconCoins /> },
            { name: "VIP Plan", icon: <IconVip /> },
            { name: "Order History", icon: <IconHistory /> },
        ]
    },
    // {
    //     section: "SYSTEM",
    //     modules: [
    //         { name: "Setting", icon: <IconSettings /> },
    //     ]
    // },

];
