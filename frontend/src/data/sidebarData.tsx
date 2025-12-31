export const routes = [
    {
        title: "Home",
        url: "/",
        allowedRoles: ["superAdmin", "user"],
    },
    {
        title: "Setting",
        url: "/setting",
        allowedRoles: ["superAdmin", "user"],
    },
    {
        title: "Super Admin Setting",
        url: "/superAdminSetting",
        allowedRoles: ["superAdmin"],
    },
    {
        title: "User Setting",
        url: "/userSetting",
        allowedRoles: ["user"],
    },
    {
        title: "Meal Tracker",
        url: "/calorie-tracker",
        allowedRoles: ["user"],
    },
    {
        title: "Activity Logs",
        url: "/activity-logs",
        allowedRoles: ["user"],
    }
]

export const temRoute = [
    {
        title: "Home",
        url: "/",
    },
    {
        title: "Setting",
        url: "/Setting",
    }
]