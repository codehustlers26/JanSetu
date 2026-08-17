/* =========================================
   SIDEBAR
========================================= */

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("open");

});


/* =========================================
   CLOSE SIDEBAR WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", (event) => {

    if (
        window.innerWidth <= 800 &&
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        sidebar.classList.remove("open");

    }

});


/* =========================================
   NAVIGATION ACTIVE STATE
========================================= */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* =========================================
   STATISTICS COUNTER ANIMATION
========================================= */

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target =
                    Number(counter.dataset.target);

                let current = 0;

                const increment =
                    Math.max(1, Math.ceil(target / 30));

                const updateCounter = () => {

                    current += increment;

                    if (current >= target) {

                        counter.textContent = target;

                    } else {

                        counter.textContent = current;

                        requestAnimationFrame(
                            updateCounter
                        );

                    }

                };

                updateCounter();

                observer.unobserve(counter);

            }

        });

    },

    {
        threshold: 0.5
    }

);

counters.forEach(counter => {
    observer.observe(counter);
});


/* =========================================
   NOTIFICATIONS
========================================= */

const notificationBtn =
    document.getElementById("notificationBtn");

const notificationPanel =
    document.getElementById("notificationPanel");

const closeNotifications =
    document.getElementById("closeNotifications");


notificationBtn.addEventListener("click", () => {

    notificationPanel.classList.toggle("show");

});


closeNotifications.addEventListener("click", () => {

    notificationPanel.classList.remove("show");

});


document.addEventListener("click", (event) => {

    if (
        !notificationPanel.contains(event.target) &&
        !notificationBtn.contains(event.target)
    ) {

        notificationPanel.classList.remove("show");

    }

});


/* =========================================
   REPORT BUTTON
========================================= */

const reportButtons =
    document.querySelectorAll(".report-btn");

reportButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert(
            "Report Issue page will open here."
        );

        // Later:
        // window.location.href = "report.html";

    });

});


/* =========================================
   BUDGET OPTIONS
========================================= */

const budgetOptions =
    document.querySelectorAll(".budget-option");

budgetOptions.forEach(option => {

    option.addEventListener("click", function() {

        budgetOptions.forEach(item => {

            item.style.borderColor = "";

            item.style.background = "";

        });

        this.style.borderColor = "#2563eb";

        this.style.background = "#eff6ff";

    });

});


/* =========================================
   LOGOUT
========================================= */

const logoutBtn =
    document.querySelector(".logout-btn");

logoutBtn.addEventListener("click", () => {

    const confirmLogout =
        confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        alert("Logout functionality will be connected to backend.");

    }

});


/* =========================================
   SMOOTH CARD HOVER EFFECT
========================================= */

const cards =
    document.querySelectorAll(".dashboard-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = "0.25s";

    });

});


console.log(
    "CivicLens Citizen Dashboard loaded successfully."
);