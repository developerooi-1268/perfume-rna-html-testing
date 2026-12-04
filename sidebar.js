
(() => {
    function initializeSidebar() {
        const menuButton = document.getElementById("hamburger-button");
        const sidebar = document.getElementById("mobile-sidebar");
        const overlay = document.getElementById("sidebar-overlay");
        const appRoot = document.getElementById("homepage-screen-root");

        if (!menuButton || !sidebar || !overlay || !appRoot) {
            console.error("Sidebar initialization failed:", {
                menuButton: !!menuButton,
                sidebar: !!sidebar,
                overlay: !!overlay,
                appRoot: !!appRoot
            });
            return;
        }

        function openMobileSidebar() {
            sidebar.classList.add("is-open");
            overlay.classList.add("is-visible");
            appRoot.classList.add("sidebar-open");

            sidebar.removeAttribute("inert");
            sidebar.setAttribute("aria-hidden", "false");
            overlay.setAttribute("aria-hidden", "false");
            menuButton.setAttribute("aria-expanded", "true");
            menuButton.setAttribute("aria-label", "Close navigation menu");
            menuButton.classList.add("is-open");
        }

        function closeMobileSidebar() {
            sidebar.classList.remove("is-open");
            overlay.classList.remove("is-visible");
            appRoot.classList.remove("sidebar-open");

            sidebar.setAttribute("inert", "");
            sidebar.setAttribute("aria-hidden", "true");
            overlay.setAttribute("aria-hidden", "true");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.classList.remove("is-open");
        }

        menuButton.addEventListener("click", () => {
            if (sidebar.classList.contains("is-open")) {
                closeMobileSidebar();
            } else {
                openMobileSidebar();
            }
        });

        overlay.addEventListener("click", closeMobileSidebar);

        sidebar.querySelectorAll("[data-sidebar-link]").forEach(link => {
            link.addEventListener("click", closeMobileSidebar);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMobileSidebar();
            }
        });

        window.closeMobileSidebar = closeMobileSidebar;

        console.log("Sidebar initialized successfully.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeSidebar);
    } else {
        initializeSidebar();
    }
})();
