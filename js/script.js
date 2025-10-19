document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the href value without the #
            const targetId = this.textContent.toLowerCase().replace(/\s+/g, '-');
            
            // Find the corresponding section
            const targetSection = document.querySelector(`.${targetId}`);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});