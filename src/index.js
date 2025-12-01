// index.js is the entry point for the restaurant site, which acts as a single page application (SPA).
// The SPA uses content generated in modules' functions as "pages", with a consistent nav bar on the page,
// as well as a background placeholder image of a restaurant from Unsplash.


import "./styles.css"; // styles for the website


// Functions for constructing content, imported from modules
import homePage from "./pages/home"; // home  page content
import menuPage from "./pages/menu"; // menu  page content
import aboutPage from "./pages/about"; // about page content

// Function to move between pages
function loadPage(pageName) {
    switch (pageName) {
        case "home":
            homePage();
            break;
        case "menu":
            menuPage();
            break;
        case "about":
            aboutPage();
            break;
        default:
            console.log("Unrocognised page name in loadPage() in index.js");
    }

    globalThis.scrollTo({ top: 0, left: 0, behavior: "smooth" });
}


// Get home button working in navbar, using the homePage module to construct its content
const homeButton = document.querySelector("#nav-home");
homeButton.addEventListener("click", () => { loadPage("home"); })

// Get menu button working in navbar, using the menuPage module to construct its content
const menuButton = document.querySelector("#nav-menu");
menuButton.addEventListener("click", () => { loadPage("menu"); })

// Get about button working in navbar, using the aboutPage module to construct its content
const aboutButton = document.querySelector("#nav-about");
aboutButton.addEventListener("click", () => { loadPage("about"); })


// Send user to the homepage on loading the site
loadPage("home");