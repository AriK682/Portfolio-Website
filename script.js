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


document.addEventListener('mousemove',(event) => {

    //make star
    const star = document.createElement('span');

    star.textContent = '✦';
    star.style.position = 'fixed';
    star.style.left = event.clientX + 'px';
    star.style.top = event.clientY + 'px';
    star.style.color = '#f56387'
    star.style.fontSize = '20px';
    star.style.pointerEvents = 'none';
    star.style.zIndex = '9999';

    document.body.appendChild(star);

    //animate the star

    const animation = star.animate([
        {opacity: 1, transform: 'scale(1)'}, {opacity: 0, transform: 'translateY(20px) scale(0)'}
    ], {
        duration: 600
    });

    //remove after aniamtion
    animation.onfinish = () => star.remove();
    

});