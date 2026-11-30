// COMMON NAVIGATION

document.addEventListener("DOMContentLoaded", function () {

    var currentPage = window.location.pathname.split("/");
    currentPage = currentPage[currentPage.length - 1].toLowerCase();

    var links = document.querySelectorAll(".navigation a");

    for (var i = 0; i < links.length; i++) {

        var linkPage = links[i].getAttribute("href").split("/");
        linkPage = linkPage[linkPage.length - 1].toLowerCase();

        if (linkPage === currentPage) {
            links[i].classList.add("active");
        } else {
            links[i].classList.remove("active");
        }
    }

});
