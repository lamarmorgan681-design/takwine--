/* =========================================
   TAKWINE — NAVIGATION
========================================= */


/* =========================================
   UPDATE NAVBAR
========================================= */

function updateNavbar() {

    const currentUser = getCurrentUser();

    const navbarActions =
        document.querySelector(".navbar-actions");


    if (!navbarActions) {
        return;
    }


    if (currentUser) {

        navbarActions.innerHTML = `

            <a
                href="my-works.html"
                class="btn btn-primary"
            >
                أعمالي
            </a>

            <a
                href="profile.html"
                class="btn btn-outline"
            >
                حسابي
            </a>

            <button
                type="button"
                class="btn btn-outline"
                id="logoutButton"
            >
                خروج
            </button>

        `;


        const logoutButton =
            document.getElementById(
                "logoutButton"
            );


        if (logoutButton) {

            logoutButton.addEventListener(
                "click",
                logoutUser
            );

        }

    } else {

        navbarActions.innerHTML = `

            <a
                href="login.html"
                class="btn btn-outline"
            >
                تسجيل الدخول
            </a>

            <a
                href="signup.html"
                class="btn btn-primary"
            >
                إنشاء حساب
            </a>

        `;

    }

}


/* =========================================
   MARK ACTIVE NAV LINK
========================================= */

function setActiveNavigation() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop();


    const navLinks =
        document.querySelectorAll(
            ".main-nav a"
        );


    navLinks.forEach(
        function (link) {

            const linkPage =
                link.getAttribute("href")
                    ?.split("/")
                    .pop();


            if (
                linkPage &&
                linkPage === currentPage
            ) {

                link.classList.add(
                    "active"
                );

            }

        }
    );

}


/* =========================================
   ADD MOBILE NAV CLASS
========================================= */

function initializeMobileNavigation() {

    const navbar =
        document.querySelector(".navbar");


    if (!navbar) {
        return;
    }


    const nav =
        document.querySelector(".main-nav");


    if (!nav) {
        return;
    }


    nav.addEventListener(
        "click",
        function (event) {

            const link =
                event.target.closest("a");


            if (!link) {
                return;
            }


            nav.classList.remove(
                "mobile-open"
            );

        }
    );

}


/* =========================================
   PROTECT AUTHOR PAGES
========================================= */

function protectAuthorPages() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop();


    const protectedPages = [

        "profile.html",

        "my-works.html",

        "new-work.html"

    ];


    if (
        protectedPages.includes(
            currentPage
        )
    ) {

        const currentUser =
            getCurrentUser();


        if (!currentUser) {

            window.location.href =
                "login.html";

        }

    }

}


/* =========================================
   INITIALIZE NAVIGATION
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateNavbar();

        setActiveNavigation();

        initializeMobileNavigation();

        protectAuthorPages();

    }
);