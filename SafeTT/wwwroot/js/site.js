// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("sidebar");

    const sidebarToggle =
        document.getElementById("sidebarToggle");

    // Mobile sidebar toggle
    if (sidebar && sidebarToggle) {

        sidebarToggle.addEventListener("click", function () {

            const isOpen = sidebar.classList.toggle("show");

            sidebarToggle.setAttribute("aria-expanded", isOpen);

        });

        document.addEventListener("click", function (event) {

            if (!sidebar.contains(event.target) &&
                !sidebarToggle.contains(event.target)) {

                sidebar.classList.remove("show");

                sidebarToggle.setAttribute("aria-expanded", "false");

            }

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                sidebar.classList.remove("show");

                sidebarToggle.setAttribute("aria-expanded", "false");

            }

        });

    }

    // Highlight active navigation link
    const currentPath = window.location.pathname.toLowerCase();

    const menuLinks =
        document.querySelectorAll(".sidebar-menu a[href]");

    menuLinks.forEach(function (link) {

        const linkPath =
            new URL(link.href).pathname.toLowerCase();

        if (currentPath === linkPath) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });

});
