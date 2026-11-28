
/* =========================================
   THE CHOSEN GROUP OF SCHOOLS
   COMPLETE MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. SELECT ELEMENTS
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const navLinks = document.querySelectorAll(".nav-link");
    const admissionForm = document.getElementById("admissionForm");
    const toast = document.getElementById("toast");
    const currentYear = document.getElementById("currentYear");

    // =====================================
    // 2. FOOTER YEAR
    // =====================================

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    function closeMenu() {
        if (!mainNav || !menuToggle) return;

        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        const navCTA = mainNav.querySelector(".nav-cta");

        if (navCTA) {
            navCTA.addEventListener("click", closeMenu);
        }

        document.addEventListener("click", event => {
            const clickedInsideNav = mainNav.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideNav && !clickedToggle) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }

    // =====================================
    // 4. ACTIVE NAVIGATION LINK
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;

                    navLinks.forEach(link => {
                        const isActive =
                            link.getAttribute("href") === `#${sectionId}`;

                        link.classList.toggle("active", isActive);
                    });
                }
            });
        }, {
            rootMargin: "-35% 0px -55% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    // =====================================
    // 5. TOAST NOTIFICATION
    // =====================================

    let toastTimeout;

    function showToast(message) {
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
            toast.classList.remove("show");
        }, 3500);
    }

    // =====================================
    // 6. ADMISSION ENQUIRY FORM
    // =====================================

    if (admissionForm) {
        admissionForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!admissionForm.checkValidity()) {
                admissionForm.reportValidity();
                return;
            }

            const formData = new FormData(admissionForm);

            const parentName = formData.get("parentName").trim();
            const parentEmail = formData.get("parentEmail").trim();
            const parentPhone = formData.get("parentPhone").trim();
            const schoolLevel = formData.get("schoolLevel");
            const message = formData.get("message").trim();

            if (!parentName || !parentEmail || !parentPhone || !schoolLevel) {
                showToast("Please complete all required fields.");
                return;
            }

            /*
              IMPORTANT:
              Replace this address with the school's real admissions email.
              This is a mailto form, not a database-backed form.
            */

            const schoolEmail = "chosenschool@gmail.com";

            const subject = encodeURIComponent(
                "Admission Enquiry - The Chosen Group of Schools"
            );

            const body = encodeURIComponent(
                `ADMISSION ENQUIRY

Parent / Guardian: ${parentName}
Email: ${parentEmail}
Phone: ${parentPhone}
Programme of Interest: ${schoolLevel}

Message:
${message || "No additional message."}
`
            );

            const emailLink =
                `mailto:${schoolEmail}?subject=${subject}&body=${body}`;

            showToast("Opening your email application...");

            window.location.href = emailLink;
        });
    }

    // =====================================
    // 7. CLOSE MENU WHEN SCREEN RESIZES
    // =====================================

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            closeMenu();
        }
    });

    // =====================================
    // 8. IMAGE FALLBACK
    // =====================================

    document.querySelectorAll("img").forEach(image => {
        image.addEventListener("error", () => {
            image.style.backgroundColor = "#e8e3d8";
            image.style.minHeight = "180px";
            image.alt = "Image currently unavailable";
        });
    });

    // =====================================
    // 9. INITIALISE WEBSITE
    // =====================================

    closeMenu();

    console.log(
        "The Chosen Group of Schools website is ready."
    );

});
