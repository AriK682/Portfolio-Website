//get links for projects
const projectLinks = document.querySelectorAll('.project-link');

//go through each link and add an event listener
projectLinks.forEach(link => {
    link.addEventListener('click', (event) => {

        event.preventDefault(); // Prevent the default link behavior
        
        window.open(link.href, '_blank'); // Open the project in a new tab
    });
});