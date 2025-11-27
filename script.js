
        // Wait for DOM to be fully loaded
        document.addEventListener('DOMContentLoaded', function() {
            const toggleColorBtn = document.getElementById('toggle-color');
            
            // Check if button exists
            if (toggleColorBtn) {
                console.log('Toggle button found!'); // Debug message
                
                toggleColorBtn.addEventListener('click', function() {
                    document.body.classList.toggle('dark');
                    console.log('Dark mode toggled!'); // Debug message
                });
            } else {
                console.error('Toggle button NOT found!'); // Debug message
            }
        });


 const backToTopBtn = document.getElementById('backToTop');

        // Smooth scroll to top when button is clicked
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });


// PROJECT CARD CLICK HANDLER


    const c = document.getElementById("myCanvas");
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(20, 20, 150, 100);



