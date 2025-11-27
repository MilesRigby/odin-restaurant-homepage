// Decorative image to make the page appear more appealing, for the home page's main heading section
import homeImage from "../images/brian-wegman-QtLYiB6P-KM-unsplash.jpg";


// Function to create the home page content and add it to the DOM
const homePage = () => {

    // content object
    const content = document.querySelector("#content");

    // Clear current content
    content.innerHTML = "";

    // Home page title and image
    const titleSection = document.createElement("section");

    const header = document.createElement("h1");
    header.innerText = "Bruce's Barbeque Buffet";
    header.className = "page-header";
    titleSection.appendChild(header);

    const mainImage = document.createElement("img");
    mainImage.src = homeImage;
    mainImage.className = "main-image"
    titleSection.appendChild(mainImage);

    content.appendChild(titleSection);
    
    // Description for eating a meal in the restaurant
    const eatInOptionSection = document.createElement("section");

    let subHeader = document.createElement("h2");
    subHeader.className = "sub-header";
    subHeader.innerText = "Casual Dining";
    eatInOptionSection.appendChild(subHeader);

    let description = document.createElement("p");
    description.innerHTML = `
                We offer a wide range of barbeque meals, served hot straight from our kitchen.
                <br>
                And from vegetable soups to meat substitutes our range of vegetarian and vegan options
                means anyone can enjoy our services!
    `;
    description.className = "description";
    eatInOptionSection.appendChild(description);

    content.appendChild(eatInOptionSection);
    
    // Description for the all-you-can-eat buffet
    const buffetOptionSection = document.createElement("section");

    subHeader = document.createElement("h2");
    subHeader.className = "sub-header";
    subHeader.innerText = "All You Can Eat";
    buffetOptionSection.appendChild(subHeader);

    description = document.createElement("p");
    description.innerHTML = `
                Don't fancy a set meal?
                <br>
                For a fair price gain unlimited access to our full array of barbeque foods, including a salad bar.
                We'll even throw in a free dessert if you've still got room!
    `;
    description.className = "description";
    buffetOptionSection.appendChild(description);

    content.appendChild(buffetOptionSection);
    
    // Description for external events
    const eventsOptionSection = document.createElement("section");

    subHeader = document.createElement("h2");
    subHeader.className = "sub-header";
    subHeader.innerText = "Events";
    eventsOptionSection.appendChild(subHeader);

    description = document.createElement("p");
    description.innerHTML = `
                Got big plans and too many people to book in? We'll come to you!
                Formal events, weddings, even house warming parties - just get in touch and we'll set up our
                grill wherever you take us!
                <br>
                Prices may depend on venue - contact us for more info.
    `;
    description.className = "description";
    eventsOptionSection.appendChild(description);

    content.appendChild(eventsOptionSection);

}


// Export the function for constructing the home page's content as the module's default binding
export default homePage;