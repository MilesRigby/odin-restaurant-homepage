/*
        <section>
            <h1 class="sub-header">Contact Us:</h1>
            <p class="description">
                Whether you'd like to reserve a table by phone, organise an event with us, 
                or ask about any of our policies, please don't hesitate to reach out!
            </p>

            

        </section>
*/

// Function to create the about page content and add it to the DOM.
const aboutPage = () => {

    // content object
    const content = document.querySelector("#content");

    // Clear current content
    content.innerHTML = "";



    /* "About us" section */
    const aboutUsSection = document.createElement("section");

    const header = document.createElement("h1");
    header.className = "page-header";
    header.innerText = "About Us:";
    aboutUsSection.appendChild(header);

    let description = document.createElement("p");
    description.className = "description";
    description.textContent = `
                Opening our doors in the 1970s, we've been serving customers for decades,
                and building on the tradition of the family barbeque we've never known a year when
                our food wasn't celebrated. Lorem ipsum dolor sit amet consectetur adipiscing elit. 
                Placerat in id cursus mi pretium tellus duis. Urna tempor pulvinar vivamus fringilla 
                lacus nec metus. Integer nunc posuere ut hendrerit semper vel class. Conubia nostra 
                inceptos himenaeos orci varius natoque penatibus. Mus donec rhoncus eros lobortis nulla 
                molestie mattis. Purus est efficitur laoreet mauris pharetra vestibulum fusce. Sodales 
                consequat magna ante condimentum neque at luctus. Ligula congue sollicitudin erat viverra
                ac tincidunt nam. Lectus commodo augue arcu dignissim velit aliquam imperdiet. Cras 
                eleifend turpis fames primis vulputate ornare sagittis. Libero feugiat tristique accumsan 
                maecenas potenti ultricies habitant. Cubilia curae hac habitasse platea dictumst lorem 
                ipsum. Faucibus ex sapien vitae pellentesque sem placerat in. Tempus leo eu aenean sed 
                diam urna tempor.
    `;
    aboutUsSection.appendChild(description);

    content.appendChild(aboutUsSection);



    /* "Contact us" section */
    const contactSection = document.createElement("section");
    contactSection.className = "contact-info";

    const subHeader = document.createElement("h2");
    subHeader.className = "sub-header";
    subHeader.innerText = "Contact Us:";
    contactSection.appendChild(subHeader);

    // Contact message form, for submitting single messages from the site
    const contactForm = document.createElement("form");
    contactForm.className = "user-message";

    const messageLabel = document.createElement("label");
    messageLabel.setAttribute("for", "message");
    messageLabel.innerText = "Write us a message: ";
    contactForm.appendChild(messageLabel);

    const messageArea = document.createElement("textarea");
    messageArea.className = "message-area";
    messageArea.setAttribute("name", "message");
    messageArea.setAttribute("placeholder", "Write your message here");
    contactForm.appendChild(messageArea);

    const messageSubmitButton = document.createElement("button");
    messageSubmitButton.className = "submit-button";
    messageSubmitButton.innerText = "Send";
    messageSubmitButton.addEventListener("click", (event) => { event.preventDefault(); }) // No form functionality, but this prevents reloading the SPA on click, which kicks users to the Home tab
    contactForm.appendChild(messageSubmitButton);

    contactSection.appendChild(contactForm);

    // Other contact info for customers to reach out

    let contactInfo = document.createElement("p");
    contactInfo.className = "phone-number";
    contactInfo.innerText = "Call us: 01234-567-890";
    contactSection.appendChild(contactInfo);

    contactInfo = document.createElement("p");
    contactInfo.className = "mail-address";
    contactInfo.innerText = "Send us a letter: 13 Hildenbur Way, Shaftesbury (SP7 8OW)";
    contactSection.appendChild(contactInfo);

    contactInfo = document.createElement("p");
    contactInfo.className = "email";
    contactInfo.innerText = "Reach out to our email: grilling@barbeque.cook";
    contactSection.appendChild(contactInfo);


    content.appendChild(contactSection);

}


// Export the function for constructing the home page's content as the module's default binding
export default aboutPage;