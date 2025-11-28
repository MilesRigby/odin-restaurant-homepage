// Function to create the about page content and add it to the DOM.
const aboutPage = () => {

    // content object
    const content = document.querySelector("#content");

    // Clear current content
    content.innerHTML = "";

    // Placeholder content
    const placeHolder = document.createElement("p");
    placeHolder.innerText = "ABOUT PLACEHOLDER";

    // Remember to prevent default on send button!

    content.appendChild(placeHolder);

}


// Export the function for constructing the home page's content as the module's default binding
export default aboutPage;