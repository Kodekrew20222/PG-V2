document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const textElement = entry.target.querySelector(".float-in-text");
            if (entry.isIntersecting) {
                textElement.classList.add("visible");
            } else {
                textElement.classList.remove("visible");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".animate-section").forEach((section) => {
        observer.observe(section);
    });
});

$(document).ready(function () { callshowpopup(); }); var showpopup; function callshowpopup() { showpopup = setTimeout(function () { $("#modalpopup").modal("show"); }, 1000); }