const mainCoursesData = [
    {
        name: "Course Name",
        description: `
            Lorem ipsum dolor sit amet consectetur adipiscing elit. 
            Placerat in id cursus mi pretium tellus duis.`,
        price: "£23.99",
        veg: "£21.99"
    },
    {
        name: "Course Name",
        description: `
            Lorem ipsum dolor sit amet consectetur adipiscing elit. 
            Placerat in id cursus mi pretium tellus duis.`,
        price: "£22.99",
        veg: "£19.99"
    },
    {
        name: "Course Name",
        description: `
            Lorem ipsum dolor sit amet consectetur adipiscing elit. 
            Placerat in id cursus mi pretium tellus duis.`,
        price: "£18.99",
        veg: "£17.99"
    },
    {
        name: "Course Name",
        description: `
            Lorem ipsum dolor sit amet consectetur adipiscing elit. 
            Placerat in id cursus mi pretium tellus duis.`,
        price: "£27.99",
        veg: "£24.99"
    },
]

const dessertsData = [
    {
        name: "Dessert Name",
        description: `
            Lorem ipsum dolor sit amet consectetur adipiscing elit. 
            Placerat in id cursus mi pretium tellus duis.`,
        price: "£5.99"
    },
    {
        name: "Dessert Name",
        description: `
            Lorem ipsum dolor sit amet consectetur adipiscing elit. 
            Placerat in id cursus mi pretium tellus duis.`,
        price: "£7.99"
    },
    {
        name: "Dessert Name",
        description: `
            Lorem ipsum dolor sit amet consectetur adipiscing elit. 
            Placerat in id cursus mi pretium tellus duis.`,
        price: "£8.99"
    },
    {
        name: "Dessert Name",
        description: `
            Lorem ipsum dolor sit amet consectetur adipiscing elit. 
            Placerat in id cursus mi pretium tellus duis.`,
        price: "£7.99"
    },
]

const softDrinksData = [
    {
        name: "Drink Name",
        price: "£1.99"
    },
    {
        name: "Drink Name",
        price: "£2.99"
    },
    {
        name: "Drink Name",
        price: "£2.49"
    },
    {
        name: "Drink Name",
        price: "£3.49"
    },
]

const alcoholicDrinksData = [
    {
        name: "Drink Name",
        price: "£8.49"
    },
    {
        name: "Drink Name",
        price: "£7.49"
    },
    {
        name: "Drink Name",
        price: "£8.99"
    },
    {
        name: "Drink Name",
        price: "£6.99"
    },
]



// Function to create single menu items, formatted based on avaliable info: 
// no description - dessert; description but no "veg" field (price for veg/vegan option) - dessert; otherwise - main
function createMenuDomElement(menuItem) {
    const menuElement = document.createElement("div");

    // Always add a header for the item name
    const itemHeader = document.createElement("h3");
    itemHeader.className = "item-header";
    itemHeader.innerText = menuItem.name;
    menuElement.appendChild(itemHeader);

    // Add item description if present
    if ( Object.hasOwn(menuItem, "description") ) {
        const description = document.createElement("p");
        description.className = "description";
        description.textContent = menuItem.description;
        menuElement.appendChild(description);
    }

    // If there's no veg/vegan option, add a single line price
    if ( !Object.hasOwn(menuItem, "veg") ) {
        const linePrice = document.createElement("p");
        linePrice.className = "price line-price";
        linePrice.textContent = menuItem.price;
        menuElement.appendChild(linePrice);
    }
    
    // otherwise, add a prices section with meat and veg/vegan prices
    else {

        // prices for full and veg/vegan options
        const prices = document.createElement("div");
        prices.className = "prices";

        // full buffet
        let price = document.createElement("div");

        let subHeader = document.createElement("h3");
        subHeader.className = "price-header";
        subHeader.innerText = "Full Feast";
        price.appendChild(subHeader);

        let description = document.createElement("p");
        description.className = "price";
        description.textContent = menuItem.price;
        price.appendChild(description);

        prices.appendChild(price);

        // veg/vegan option
        price = document.createElement("div");

        prices.appendChild(price);

        subHeader = document.createElement("h3");
        subHeader.className = "price-header";
        subHeader.innerText = "Vegetarian & Vegan";
        price.appendChild(subHeader);

        description = document.createElement("p");
        description.className = "price";
        description.textContent = menuItem.veg;
        price.appendChild(description);

        menuElement.appendChild(prices);

    }


    // return completed DOM element
    return menuElement;
}

// Function to create the menu page content and add it to the DOM.
const menuPage = () => {

    // content object
    const content = document.querySelector("#content");

    // Clear current content
    content.innerHTML = "";

    // Initialise reusable element names
    let description;
    let subHeader;
    let prices;
    let price;

    /* Header section for menu page */
    const headerSection = document.createElement("section");

    const pageHeader = document.createElement("h1");
    pageHeader.className = "page-header";
    pageHeader.innerText = "Check Out Our Menu";
    headerSection.appendChild(pageHeader);

    description = document.createElement("p");
    description.className = "description";
    description.textContent = `
        Take the opportunity to scout out our menu before you come in,
        or see what foods you'll want us to bring to that next big event!`
    headerSection.appendChild(description);


    content.appendChild(headerSection);


    /* Buffet section with prices for a full buffet and veg/vegan option */
    const buffetSection = document.createElement("section");

    subHeader = document.createElement("h2");
    subHeader.className = "sub-header";
    subHeader.innerText = "Barbeque Buffet";
    buffetSection.appendChild(subHeader);

    description = document.createElement("p");
    description.className = "description";
    description.innerHTML = `
        Enjoy our full range of barbequed meats with a range of sauces and sides, all available at 
        the buffet area with food stocked straight from our kitchen. Also gain access to our salad 
        bar, with everything from bread and butter to potato and ceasar salads.
        <br>
        For a reduced price vegetarians and vegans can access the salad bar, as well as a special 
        range of substitute meats so everyone can enjoy that classic barbeque atmosphere!`
    buffetSection.appendChild(description);


    // prices for full and veg/vegan options
    prices = document.createElement("div");
    prices.className = "prices";

    // full buffet
    price = document.createElement("div");

    subHeader = document.createElement("h3");
    subHeader.className = "price-header";
    subHeader.innerText = "Full Feast";
    price.appendChild(subHeader);

    description = document.createElement("p");
    description.className = "price";
    description.textContent = `£43.99`
    price.appendChild(description);

    prices.appendChild(price);

    // veg/vegan option
    price = document.createElement("div");

    prices.appendChild(price);

    subHeader = document.createElement("h3");
    subHeader.className = "price-header";
    subHeader.innerText = "Vegetarian & Vegan";
    price.appendChild(subHeader);

    description = document.createElement("p");
    description.className = "price";
    description.textContent = `£38.99`;
    price.appendChild(description);

    buffetSection.appendChild(prices);


    content.appendChild(buffetSection);


    /* Main courses section */
    const mainsSection = document.createElement("section");

    subHeader = document.createElement("h2");
    subHeader.className = "sub-header";
    subHeader.innerText = "Main Morsels";
    mainsSection.appendChild(subHeader);

    description = document.createElement("p");
    description.className = "description";
    description.textContent = `
        Select from our array of Main Courses, all classic barbeque meals hand crafted by our head 
        chef. Vegetarian options available for certain dishes, using meat substitutes to bring the
        barbeque to everyone!`
    mainsSection.appendChild(description);

    // Menu section, built using seperate function (similar components)
    const mainMenu = document.createElement("div");
    mainMenu.className = "courses-list";

    // Loop through main menu items
    for (let i=0; i<mainCoursesData.length; i++) {
        const menuElement = createMenuDomElement(mainCoursesData[i]);
        mainMenu.appendChild(menuElement);
    }

    mainsSection.appendChild(mainMenu);

    content.appendChild(mainsSection);


    /* Desserts section */
    const dessertsSection = document.createElement("section");

    subHeader = document.createElement("h2");
    subHeader.className = "sub-header";
    subHeader.innerText = "Delightful Desserts";
    dessertsSection.appendChild(subHeader);

    description = document.createElement("p");
    description.className = "description";
    description.textContent = `
        A collection of desserts freshly chilled. All desserts come with your choice of vanilla ice
        cream or a smooth double cream, either poured or served as a side. Vegan versions available. 
        Get any one dessert free with either buffet option!`
    dessertsSection.appendChild(description);

    // Menu section, built using seperate function (similar components)
    const dessertMenu = document.createElement("div");
    dessertMenu.className = "courses-list";

    // Loop through dessert items
    for (let i=0; i<dessertsData.length; i++) {
        const menuElement = createMenuDomElement(dessertsData[i]);
        dessertMenu.appendChild(menuElement);
    }

    dessertsSection.appendChild(dessertMenu);

    content.appendChild(dessertsSection);


    /* Drinks section */
    const drinksSection = document.createElement("section");

    subHeader = document.createElement("h2");
    subHeader.className = "sub-header";
    subHeader.innerText = "Distinctive Desserts";
    drinksSection.appendChild(subHeader);

    description = document.createElement("p");
    description.className = "description";
    description.textContent = `
        Enjoy our selection of drinks, whether one of our carefully crafted cocktails or a 
        refreshing soft drink.`
    drinksSection.appendChild(description);

    // drinks menu split into two seperate lists - soft and alcoholic
    const drinksMenu = document.createElement("div");
    drinksMenu.className = "drinks-menu";

    // Soft
    const softDrinks = document.createElement("div");
    softDrinks.className = "drinks-list";

    let drinksHeader = document.createElement("h3");
    drinksHeader.className = "drinks-header";
    drinksHeader.innerText = "Soft Drinks";
    softDrinks.appendChild(drinksHeader);

    let drinksList = document.createElement("div");
    drinksList.className = "courses-list";

    // Loop over soft drink items
    for (let i=0; i<softDrinksData.length; i++) {
        const menuElement = createMenuDomElement(softDrinksData[i]);
        drinksList.appendChild(menuElement);
    }

    softDrinks.appendChild(drinksList);

    drinksMenu.appendChild(softDrinks);

    // alcoholic
    const alcoholicDrinks = document.createElement("div");
    alcoholicDrinks.className = "drinks-list";

    drinksHeader = document.createElement("h3");
    drinksHeader.className = "drinks-header";
    drinksHeader.innerText = "Alcoholic Drinks";
    alcoholicDrinks.appendChild(drinksHeader);

    drinksList = document.createElement("div");
    drinksList.className = "courses-list";

    // Loop over alcoholic drink items
    for (let i=0; i<alcoholicDrinksData.length; i++) {
        const menuElement = createMenuDomElement(alcoholicDrinksData[i]);
        drinksList.appendChild(menuElement);
    }

    alcoholicDrinks.appendChild(drinksList);

    drinksMenu.appendChild(alcoholicDrinks);

    drinksSection.appendChild(drinksMenu);


    // add drinks section to the page
    content.appendChild(drinksSection);

}


// Export the function for constructing the menu page's content as the module's default binding
export default menuPage;