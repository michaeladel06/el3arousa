// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
    // Scaling logic to maintain exactly the same layout ratio on any screen size
    function resizePage() {
        const wrapper = document.querySelector('.page-wrapper');
        // Subtracting 100px from width ensures we always have horizontal spaces in F11.
        // We don't subtract from height, so normal mode doesn't shrink!
        const scale = Math.min((window.innerWidth - 100) / 1600, window.innerHeight / 900);
        
        if (document.body.classList.contains('fixed-canvas')) {
            wrapper.style.transform = `scale(${scale})`;
        } else {
            wrapper.style.zoom = scale;
        }
    }
    window.addEventListener('resize', resizePage);
    resizePage();

    // Create a GSAP timeline
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // 1. Fade in Navbar elements
    tl.fromTo(".social-icon",
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }
    )
        .fromTo(".nav-pill",
            { y: -20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
            "-=0.4"
        )
        .fromTo(".nav-right .nav-logo",
            { x: 20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6 },
            "-=0.4"
        );

    // Conditional Animations based on the page content
    if (document.querySelector(".hero")) {
        // Page: index.html
        tl.fromTo(".brand-title",
            { y: 50, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 1 },
            "-=0.2"
        )
        .fromTo(".hero .btn",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            "-=0.5"
        )
        .fromTo(".product-wrapper",
            { y: 150, opacity: 0, rotation: -5 },
            { y: 0, opacity: 1, rotation: 0, duration: 1.2, ease: "power4.out" },
            "-=0.5"
        )
        .fromTo(".circle-wrapper",
            { x: 50, opacity: 0, scale: 0.5 },
            { x: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)" },
            "-=0.8"
        )
        .fromTo(".handwriting",
            { opacity: 0, rotation: 20, scale: 0.8 },
            { opacity: 1, rotation: 10, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
            "-=0.6"
        )
        .fromTo(".circle-path",
            { strokeDasharray: "1000", strokeDashoffset: "1000" },
            { strokeDashoffset: "0", duration: 1.5, ease: "power2.inOut" },
            "-=0.4"
        )
        .fromTo(".info-headline",
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8 },
            "-=1.2"
        )
        .fromTo(".info-description",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 },
            "-=0.6"
        );
    }

    if (document.querySelector(".products-grid")) {
        // Page: products.html
        tl.fromTo(".page-title", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.2")
          .fromTo(".page-subtitle", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
          .fromTo(".product-card", 
              { y: 50, opacity: 0, scale: 0.9 }, 
              { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.5)" }, 
              "-=0.2");
    }

    if (document.querySelector(".story-content")) {
        // Page: story.html
        tl.fromTo(".page-title", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.2")
          .fromTo(".story-text", { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 1 }, "-=0.2")
          .fromTo(".story-image", { x: -50, opacity: 0, scale: 0.9 }, { x: 0, opacity: 1, scale: 1, duration: 1 }, "-=0.8");
    }

    if (document.querySelector(".contact-section")) {
        // Page: contact.html
        tl.fromTo(".page-title", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.2")
          .fromTo(".page-subtitle", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
          .fromTo(".glass-form", { y: 50, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.8 }, "-=0.2");
    }

    // Float animation for floating logo
    gsap.to(".floating-logo", {
        y: 20,
        rotation: 5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Play sound on cup hover
    const cupImg = document.querySelector('.product-img');
    const hoverSound = document.getElementById('cupHoverSound');

    cupImg.addEventListener('mouseenter', () => {
        hoverSound.currentTime = 0;
        hoverSound.play().catch(e => console.log("Audio play blocked by browser:", e));
    });
});
