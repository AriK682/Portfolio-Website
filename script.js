//get links for projects
const projectLinks = document.querySelectorAll('.project-link');
const title = document.querySelector('h1');

//go through each link and add an event listener
projectLinks.forEach(link => {
    link.addEventListener('click', (event) => {

        event.preventDefault(); // Prevent the default link behavior
        
        window.open(link.href, '_blank'); // Open the project in a new tab

        section.scrollIntoView({
            behavior: 'smooth'
        });
    });
});


title.animate([
    {transform: 'translateY(0px)'}, {transform: 'translateY(-12px)'}, {transform: 'translateY(0px)'}
], {
    duration: 2000, iterations: Infinity, easing: 'ease-in-out'
});