/* =========================================
   TAKWINE — INTERACTIONS
========================================= */


/* =========================================
   HELPERS
========================================= */

function showMessage(
    element,
    message,
    type = "success"
) {

    if (!element) {
        return;
    }


    element.className =
        "form-message " + type;


    element.textContent =
        message;

}


/* =========================================
   SIGNUP
========================================= */

function initializeSignup() {

    const form =
        document.getElementById(
            "signupForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("signupName")
                    ?.value
                    .trim();


            const email =
                document
                    .getElementById("signupEmail")
                    ?.value
                    .trim()
                    .toLowerCase();


            const password =
                document
                    .getElementById("signupPassword")
                    ?.value;


            const confirmPassword =
                document
                    .getElementById(
                        "signupConfirmPassword"
                    )
                    ?.value;


            const message =
                document.getElementById(
                    "signupMessage"
                );


            if (
                !name ||
                !email ||
                !password ||
                !confirmPassword
            ) {

                showMessage(
                    message,
                    "من فضلك املئي جميع البيانات.",
                    "error"
                );

                return;

            }


            if (password.length < 6) {

                showMessage(
                    message,
                    "كلمة المرور يجب أن تكون 6 أحرف على الأقل.",
                    "error"
                );

                return;

            }


            if (
                password !==
                confirmPassword
            ) {

                showMessage(
                    message,
                    "كلمتا المرور غير متطابقتين.",
                    "error"
                );

                return;

            }


            const users =
                getUsers();


            const existingUser =
                users.find(
                    user =>
                        user.email === email
                );


            if (existingUser) {

                showMessage(
                    message,
                    "هذا البريد الإلكتروني مسجل بالفعل.",
                    "error"
                );

                return;

            }


            const newUser = {

                id:
                    generateId("user"),

                name:

                    name,

                email:

                    email,

                password:

                    password,

                bio:

                    "",

                joinedAt:

                    new Date().toISOString(),

                worksCount:

                    0

            };


            users.push(newUser);

            saveUsers(users);

            setCurrentUser(newUser);


            showMessage(
                message,
                "تم إنشاء حسابك بنجاح ❤️",
                "success"
            );


            setTimeout(
                function () {

                    window.location.href =
                        "profile.html";

                },
                800
            );

        }
    );

}


/* =========================================
   LOGIN
========================================= */

function initializeLogin() {

    const form =
        document.getElementById(
            "loginForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document
                    .getElementById(
                        "loginEmail"
                    )
                    ?.value
                    .trim()
                    .toLowerCase();


            const password =
                document
                    .getElementById(
                        "loginPassword"
                    )
                    ?.value;


            const message =
                document.getElementById(
                    "loginMessage"
                );


            if (!email || !password) {

                showMessage(
                    message,
                    "من فضلك أدخلي البريد وكلمة المرور.",
                    "error"
                );

                return;

            }


            const users =
                getUsers();


            const user =
                users.find(
                    item =>
                        item.email === email &&
                        item.password === password
                );


            if (!user) {

                showMessage(
                    message,
                    "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
                    "error"
                );

                return;

            }


            setCurrentUser(user);


            showMessage(
                message,
                "تم تسجيل الدخول بنجاح ❤️",
                "success"
            );


            setTimeout(
                function () {

                    window.location.href =
                        "profile.html";

                },
                600
            );

        }
    );

}


/* =========================================
   PROFILE
========================================= */

function initializeProfile() {

    const profileName =
        document.getElementById(
            "profileName"
        );


    if (!profileName) {
        return;
    }


    const currentUser =
        getCurrentUser();


    if (!currentUser) {
        return;
    }


    const profileEmail =
        document.getElementById(
            "profileEmail"
        );


    const profileBio =
        document.getElementById(
            "profileBio"
        );


    const profileAvatar =
        document.getElementById(
            "profileAvatar"
        );


    const worksCount =
        document.getElementById(
            "worksCount"
        );


    profileName.textContent =
        currentUser.name;


    if (profileEmail) {

        profileEmail.textContent =
            currentUser.email;

    }


    if (profileBio) {

        profileBio.textContent =
            currentUser.bio ||
            "لم تضف نبذة عنك بعد.";

    }


    if (profileAvatar) {

        profileAvatar.textContent =
            currentUser.name
                .charAt(0)
                .toUpperCase();

    }


    const works =
        getWorks();


    const userWorks =
        works.filter(
            work =>
                work.authorId ===
                currentUser.id
        );


    if (worksCount) {

        worksCount.textContent =
            userWorks.length;

    }


}


/* =========================================
   NEW WORK
========================================= */

function initializeNewWork() {

    const form =
        document.getElementById(
            "newWorkForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const currentUser =
                getCurrentUser();


            const message =
                document.getElementById(
                    "workMessage"
                );


            if (!currentUser) {

                showMessage(
                    message,
                    "يجب تسجيل الدخول أولًا.",
                    "error"
                );

                return;

            }


            const title =
                document
                    .getElementById(
                        "workTitle"
                    )
                    ?.value
                    .trim();


            const type =
                document
                    .getElementById(
                        "workType"
                    )
                    ?.value;


            const genre =
                document
                    .getElementById(
                        "workGenre"
                    )
                    ?.value;


            const description =
                document
                    .getElementById(
                        "workDescription"
                    )
                    ?.value
                    .trim();


            if (
                !title ||
                !type ||
                !genre ||
                !description
            ) {

                showMessage(
                    message,
                    "من فضلك أكمل جميع بيانات العمل.",
                    "error"
                );

                return;

            }


            const works =
                getWorks();


            const newWork = {

                id:
                    generateId("work"),

                title:

                    title,

                type:

                    type,

                genre:

                    genre,

                description:

                    description,

                authorId:

                    currentUser.id,

                authorName:

                    currentUser.name,

                createdAt:

                    new Date().toISOString()

            };


            works.push(newWork);

            saveWorks(works);


            const users =
                getUsers();


            const userIndex =
                users.findIndex(
                    user =>
                        user.id ===
                        currentUser.id
                );


            if (userIndex !== -1) {

                users[userIndex].worksCount =
                    (
                        users[userIndex].worksCount ||
                        0
                    ) + 1;


                saveUsers(users);


                setCurrentUser(
                    users[userIndex]
                );

            }


            showMessage(
                message,
                "تم نشر العمل بنجاح ❤️",
                "success"
            );


            form.reset();


            setTimeout(
                function () {

                    window.location.href =
                        "my-works.html";

                },
                700
            );

        }
    );

}


/* =========================================
   MY WORKS
========================================= */

function initializeMyWorks() {

    const container =
        document.getElementById(
            "myWorksContainer"
        );


    if (!container) {
        return;
    }


    const currentUser =
        getCurrentUser();


    if (!currentUser) {

        container.innerHTML = `

            <div class="empty-state">

                <div class="empty-state-icon">
                    !
                </div>

                <h2>
                    يجب تسجيل الدخول
                </h2>

                <p>
                    سجلي الدخول أولًا لرؤية أعمالك.
                </p>

                <a
                    href="login.html"
                    class="btn btn-primary"
                >
                    تسجيل الدخول
                </a>

            </div>

        `;

        return;

    }


    const works =
        getWorks();


    const userWorks =
        works.filter(
            work =>
                work.authorId ===
                currentUser.id
        );


    if (!userWorks.length) {

        container.innerHTML = `

            <div
                class="empty-state"
                style="grid-column: 1 / -1;"
            >

                <div class="empty-state-icon">
                    +
                </div>

                <h2>
                    لم تنشري أي عمل بعد
                </h2>

                <p>
                    ابدئي الآن واكتبي أول عمل لكِ
                    على تكوين.
                </p>

                <a
                    href="new-work.html"
                    class="btn btn-primary"
                >
                    نشر عمل جديد
                </a>

            </div>

        `;

        return;

    }


    container.innerHTML =
        userWorks
            .map(
                function (work) {

                    return `

                        <article
                            class="work-card card"
                        >

                            <div class="work-cover">

                                <h3>
                                    ${escapeHTML(
                                        work.title
                                    )}
                                </h3>

                            </div>


                            <div class="work-info">

                                <span class="badge">
                                    ${escapeHTML(
                                        work.genre
                                    )}
                                </span>

                                <h3>
                                    ${escapeHTML(
                                        work.title
                                    )}
                                </h3>

                                <p>
                                    ${escapeHTML(
                                        work.description
                                    )}
                                </p>

                                <span class="work-author">
                                    ${escapeHTML(
                                        work.type
                                    )}
                                    •
                                    ${formatDate(
                                        work.createdAt
                                    )}
                                </span>

                            </div>

                        </article>

                    `;

                }
            )
            .join("");

}


/* =========================================
   INITIALIZE EVERYTHING
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        initializeSignup();

        initializeLogin();

        initializeProfile();

        initializeNewWork();

        initializeMyWorks();

    }
);