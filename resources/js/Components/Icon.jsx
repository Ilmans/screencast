import React from "react";
import {
    IconBook,
    IconBrandAsana,
    IconBrandMeta,
    IconBrandPagekit,
    IconBrandTidal,
    IconCategory2,
    IconClock,
    IconCloudLockOpen,
    IconCoin,
    IconCreditCard,
    IconDashboard,
    IconFileDollar,
    IconFileInvoice,
    IconHistoryToggle,
    IconHomeEco,
    IconLayoutDashboard,
    IconLogout,
    IconNews,
    IconReceipt2,
    IconRocket,
    IconSettingsBolt,
    IconUserCircle,
    IconUserPlus,
    IconUsers,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const iconComponents = {
    IconBook,
    IconBrandAsana,
    IconBrandMeta,
    IconBrandPagekit,
    IconBrandTidal,
    IconCategory2,
    IconClock,
    IconCloudLockOpen,
    IconCoin,
    IconCreditCard,
    IconDashboard,
    IconFileDollar,
    IconFileInvoice,
    IconHistoryToggle,
    IconHomeEco,
    IconLayoutDashboard,
    IconLogout,
    IconNews,
    IconReceipt2,
    IconRocket,
    IconSettingsBolt,
    IconUserCircle,
    IconUserPlus,
    IconUsers,
};

function Icon({ className, name, props }) {
    const IconComponent = iconComponents[name];

    if (!IconComponent) {
        throw new Error(`Unknown Tabler icon: ${name}`);
    }

    return (
        <IconComponent
            className={cn("w-5 h-5", className)}
            strokeWidth={1.5}
            {...props}
        />
    );
}

export default Icon;
