document.addEventListener("DOMContentLoaded", () => {
    
    // Dataset for your custom skills information panel
    const skillData = {
        html: {
            title: "HTML (HyperText Markup Language)",
            desc: "Crafting clean, semantic document structures that establish reliable accessibility, optimal search indexing, and a sturdy layout framework across all viewports."
        },
        css: {
            title: "CSS (Cascading Style Sheets)",
            desc: "Architecting flexible visual properties using Responsive Grid systems, Flexbox, media breaks, custom theme variables, and fluent transition animations."
        },
        js: {
            title: "JavaScript",
            desc: "Programming highly interactive client-side operations, manipulating asynchronous behaviors via APIs, DOM handling, and structure-driven functional components."
        },
        java: {
            title: "Java",
            desc: "Developing strong Object-Oriented layouts, computational logic platforms, architectural designs, and platform-independent application structures."
        },
        python: {
            title: "Python",
            desc: "Writing efficient scripts for mathematical modeling, automation, computer vision interfaces (like your Face Recognition tools), and parsing structured datasets."
        },
        cpp: {
            title: "C++",
            desc: "Managing lower-level algorithmic efficiency, custom memory allocations, structural performance setups, and multi-paradigm technical problem-solving."
        },
        c: {
            title: "C",
            desc: "Configuring procedural computing routines, fundamental pointer configurations, systems engineering concepts, and resource-efficient hardware abstraction."
        }
    };

    const skillCards = document.querySelectorAll(".skill-card");
    const titleDisplay = document.getElementById("skill-title");
    const descDisplay = document.getElementById("skill-desc");
    const detailBox = document.getElementById("skill-detail-display");

    // Click handler loop for dynamic skills updating
    skillCards.forEach(card => {
        card.addEventListener("click", () => {
            // Remove active classes
            skillCards.forEach(c => c.classList.remove("active"));
            
            // Activate current card
            card.classList.add("active");
            
            // Pull dictionary target attribute 
            const selectedSkill = card.getAttribute("data-skill");
            
            // Run fade animation and update display panels
            detailBox.style.animation = 'none';
            detailBox.offsetHeight; // Trigger reflow reset
            detailBox.style.animation = 'fadeIn 0.4s ease';

            titleDisplay.textContent = skillData[selectedSkill].title;
            descDisplay.textContent = skillData[selectedSkill].desc;
        });
    });
});