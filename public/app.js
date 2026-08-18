"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const searchInput =
        document.getElementById("tool-search");

    const searchResults =
        document.getElementById("search-results");

    const cards = Array.from(
        document.querySelectorAll(
            ".tool-card, .utility-card, .game-card"
        )
    );

    /*
    ========================================
    SEARCH
    ========================================
    */

    function getCardText(card) {

        const customName =
            card.getAttribute("data-tool-name") || "";

        return (
            customName +
            " " +
            card.textContent
        ).toLowerCase();

    }

    function updateSearch() {

        if (!searchInput) {
            return;
        }

        const query =
            searchInput.value
                .trim()
                .toLowerCase();

        let found = 0;

        cards.forEach(card => {

            const text =
                getCardText(card);

            const matches =
                query === "" ||
                text.includes(query);

            if (matches) {

                card.style.display = "";

                found++;

            } else {

                card.style.display = "none";

            }

        });

        /*
        ====================================
        SEARCH RESULTS TEXT
        ====================================
        */

        if (!searchResults) {
            return;
        }

        if (query === "") {

            searchResults.textContent = "";

            searchResults.style.display =
                "none";

            return;

        }

        searchResults.style.display =
            "block";

        if (found === 0) {

            searchResults.textContent =
                "No tools or games found.";

            return;

        }

        searchResults.textContent =
            `${found} ${
                found === 1
                    ? "result"
                    : "results"
            } found.`;

    }

    /*
    ========================================
    SEARCH EVENTS
    ========================================
    */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            updateSearch
        );

        searchInput.addEventListener(
            "keydown",
            event => {

                if (event.key === "Enter") {

                    event.preventDefault();

                    updateSearch();

                }

                if (event.key === "Escape") {

                    searchInput.value = "";

                    updateSearch();

                    searchInput.blur();

                }

            }
        );

    }

    /*
    ========================================
    CARD HOVER
    ========================================
    */

    cards.forEach(card => {

        card.addEventListener(
            "mouseenter",
            () => {

                card.setAttribute(
                    "data-hover",
                    "true"
                );

            }
        );

        card.addEventListener(
            "mouseleave",
            () => {

                card.removeAttribute(
                    "data-hover"
                );

            }
        );

    });

    /*
    ========================================
    SMOOTH ANCHOR SCROLL
    ========================================
    */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    const targetId =
                        link.getAttribute("href");

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }

                    const target =
                        document.querySelector(
                            targetId
                        );

                    if (!target) {
                        return;
                    }

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            );

        });

    /*
    ========================================
    LOADED
    ========================================
    */

    console.log(
        "Gaming Tools Hub loaded successfully."
    );

});