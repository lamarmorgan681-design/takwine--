/* =========================================
   TAKWINE — MAIN JAVASCRIPT
========================================= */


/* =========================================
   STORAGE KEYS
========================================= */

const TAKWINE_STORAGE = {

    users: "takwine_users",

    currentUser: "takwine_current_user",

    works: "takwine_works"

};


/* =========================================
   STORAGE HELPERS
========================================= */

function getStorageData(key, fallback = []) {

    try {

        const data = localStorage.getItem(key);

        if (!data) {
            return fallback;
        }

        return JSON.parse(data);

    } catch (error) {

        console.error(
            "Storage error:",
            error
        );

        return fallback;

    }

}


function setStorageData(key, data) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(data)
        );

        return true;

    } catch (error) {

        console.error(
            "Storage save error:",
            error
        );

        return false;

    }

}


/* =========================================
   CURRENT USER
========================================= */

function getCurrentUser() {

    return getStorageData(
        TAKWINE_STORAGE.currentUser,
        null
    );

}


function setCurrentUser(user) {

    return setStorageData(
        TAKWINE_STORAGE.currentUser,
        user
    );

}


function clearCurrentUser() {

    localStorage.removeItem(
        TAKWINE_STORAGE.currentUser
    );

}


/* =========================================
   USERS
========================================= */

function getUsers() {

    return getStorageData(
        TAKWINE_STORAGE.users,
        []
    );

}


function saveUsers(users) {

    return setStorageData(
        TAKWINE_STORAGE.users,
        users
    );

}


/* =========================================
   WORKS
========================================= */

function getWorks() {

    return getStorageData(
        TAKWINE_STORAGE.works,
        []
    );

}


function saveWorks(works) {

    return setStorageData(
        TAKWINE_STORAGE.works,
        works
    );

}


/* =========================================
   ID GENERATOR
========================================= */

function generateId(prefix = "id") {

    return (
        prefix +
        "_" +
        Date.now() +
        "_" +
        Math.random()
            .toString(36)
            .substring(2, 9)
    );

}


/* =========================================
   TEXT HELPERS
========================================= */

function escapeHTML(value) {

    if (value === null || value === undefined) {
        return "";
    }

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================
   INITIALIZE DEFAULT STORAGE
========================================= */

function initializeStorage() {

    if (
        !localStorage.getItem(
            TAKWINE_STORAGE.users
        )
    ) {

        setStorageData(
            TAKWINE_STORAGE.users,
            []
        );

    }


    if (
        !localStorage.getItem(
            TAKWINE_STORAGE.works
        )
    ) {

        setStorageData(
            TAKWINE_STORAGE.works,
            []
        );

    }

}


/* =========================================
   AUTH CHECK
========================================= */

function requireLogin() {

    const currentUser =
        getCurrentUser();


    if (!currentUser) {

        const currentPath =
            window.location.pathname;


        if (
            !currentPath.endsWith(
                "login.html"
            )
        ) {

            window.location.href =
                "login.html";

        }

        return false;

    }


    return true;

}


/* =========================================
   LOGOUT
========================================= */

function logoutUser() {

    clearCurrentUser();

    window.location.href =
        "login.html";

}


/* =========================================
   UPDATE USER
========================================= */

function updateCurrentUser(updatedData) {

    const currentUser =
        getCurrentUser();


    if (!currentUser) {
        return false;
    }


    const users =
        getUsers();


    const userIndex =
        users.findIndex(
            user =>
                user.id === currentUser.id
        );


    if (userIndex === -1) {
        return false;
    }


    const updatedUser = {

        ...users[userIndex],

        ...updatedData

    };


    users[userIndex] =
        updatedUser;


    saveUsers(users);

    setCurrentUser(updatedUser);


    return true;

}


/* =========================================
   DATE FORMATTER
========================================= */

function formatDate(dateValue) {

    if (!dateValue) {
        return "";
    }


    const date =
        new Date(dateValue);


    if (Number.isNaN(date.getTime())) {
        return "";
    }


    return date.toLocaleDateString(
        "ar-EG",
        {
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

}


/* =========================================
   GLOBAL INITIALIZATION
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        initializeStorage();

    }
);