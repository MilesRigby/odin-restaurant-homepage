# odin-restaurant-homepage
An project built with npm/webpack. The Odin Project instructs to load all DOM content from JavaScript, using only a "content" div in HTML.

This is a single page application, containing buttons for navigation between the Home, Menu, and About sections for the restaurant. There are no other features and most of the content is dummy content made using Lorem Ipsum

index.js - the entry point for webpack. Dependant on each of the scripts in the /pages folder, loading them in before setting up the page switching behaviour with a function that accepts a string - the name of a page - loads the page through the relevant /pages module, and then scrolls to the top of the loaded content. 
Initialises by loading the Home page for the user.

template.html - a mostly empty HTML file, containing the permanent nav section which sits at the top of the page, containing buttons for page navigation.

styles.css - Contains all styles for the webpage. Different pages often use the same classes on elements, allowing for some reduction in the extent of css required to style the site. Also sets the background image for the page, images/jason-leung-poI7DelFiVA-unsplash.jpg, on the html element.

/pages - A directory containing the distinct pieces of loaded content, "pages", that can be displayed. These are JavaScript files which contain functions for constructing the content, and loading it to the DOM:

 - home.js: loads the home page for the site, acting as the entry point to the SPA for a user. Presents a small description of the restaurant and the broad dining options that would be available to customers.

 - menu.js: loads the restaurant's food menu, presenting different sections of food items - an all you can eat buffet, main courses, desserts, and both soft and alcoholic drinks - in a variety of different styles.
 Contains a series of lists with objects describing different menu items which allow for easy expansion of the menu with new items. A single function handles all of the different types of menu items by checking if the relevant properties exist on the menu data objects.

 - about.js: constructs the content for an about page, describing the restaurant and providing contact information, as well as a message form for easy contact through the website. None of the info is real and the message section has no functionality, with the "Send" button doing nothing.

/images - A directory containing a pair of images:
 - jason-leung-poI7DelFiVA-unsplash.jpg, a photo by Jason Leung on Unsplash.
 - brian-wegman-QtLYiB6P-KM-unsplash.jpg, a photo by Brian Wegman on Unsplash.

Site viewable at github pages, link: https://milesrigby.github.io/odin-restaurant-homepage/
