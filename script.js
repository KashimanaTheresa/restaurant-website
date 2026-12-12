console.log("Hello, World!");
const heroText = document.querySelector(".home-page .hero-text");


// HOMEPAGE SCROLL ANIMATIONS

const homeAnimationTargets = [
    {
        element: document.querySelector(".home-page .hero-text"),
        animation: "home-fade-in"
    },
    {
        element: document.querySelector("#best-sellers h2"),
        animation: "home-zoom-in"
    },
    {
        element: document.querySelector("#choose h2"),
        animation: "home-slide-up"
    },
    {
        element: document.querySelector("#opening-hours h2"),
        animation: "home-slide-left"
    },
    {
        element: document.querySelector("#testimonial h2"),
        animation: "home-slide-right"
    }
];

const homeObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        const target = homeAnimationTargets.find(
            item => item.element === entry.target
        );

        if (!target) return;

        if (entry.isIntersecting) {

            entry.target.classList.remove("scroll-hidden");
            entry.target.classList.remove(target.animation);

            // Restart the animation
            void entry.target.offsetWidth;

            entry.target.classList.add(target.animation);

        } else {

            entry.target.classList.remove(target.animation);
            entry.target.classList.add("scroll-hidden");

        }

    });

}, {
    threshold: 0.2
});

// Observe homepage elements
homeAnimationTargets.forEach(item => {

    if (item.element) {
        item.element.classList.add("scroll-hidden");
        homeObserver.observe(item.element);
    }

});



// BEST SELLERS CAROUSEL

const carousel = document.querySelector(".meal-slides");
const nextButton = document.querySelector(".next-btn");
const prevButton = document.querySelector(".prev-btn");

if (carousel && nextButton && prevButton) {

    const meals = Array.from(
        carousel.querySelectorAll(".cards, .active-cards")
    );

    let currentIndex = meals.findIndex(
        meal => meal.classList.contains("active-cards")
    );

    // Keep the index within the number of available meals
    function getWrappedIndex(index) {
        return (index + meals.length) % meals.length;
    }

    // Display the selected meal and its neighbours
    
function showSlide(index, direction) {
    currentIndex = getWrappedIndex(index);

    const previousIndex = getWrappedIndex(currentIndex - 1);
    const nextIndex = getWrappedIndex(currentIndex + 1);

    // Get the actual meal elements, not just their indexes
    const orderedMeals = [
        meals[previousIndex],
        meals[currentIndex],
        meals[nextIndex],
        ...meals.filter((meal, i) =>
            i !== previousIndex &&
            i !== currentIndex &&
            i !== nextIndex
        )
    ];

    orderedMeals.forEach((meal, position) => {
        meal.classList.remove("active-cards");
        meal.classList.add("cards");
        meal.classList.remove("slide-in-next", "slide-in-previous");

        meal.classList.toggle("carousel-hidden", position > 2);

        if (position === 1) {
            meal.classList.remove("cards");
            meal.classList.add("active-cards");
            if (direction) {
                meal.classList.add(`slide-in-${direction}`);
            }
        }

        carousel.appendChild(meal);
    });

    return meals[currentIndex];
}


   // Next and previous buttons
nextButton.addEventListener("click", () => {
    showSlide(currentIndex + 1, "next");
});

prevButton.addEventListener("click", () => {
    showSlide(currentIndex - 1, "previous");
});

    let pointerStartX = null;
    let activePointerId = null;

    carousel.addEventListener("pointerdown", (event) => {
        if (!event.isPrimary) return;

        pointerStartX = event.clientX;
        activePointerId = event.pointerId;
        carousel.setPointerCapture(event.pointerId);
    });

    carousel.addEventListener("pointerup", (event) => {
        if (event.pointerId !== activePointerId || pointerStartX === null) return;

        const swipeDistance = event.clientX - pointerStartX;
        pointerStartX = null;
        activePointerId = null;

        if (swipeDistance < -50) {
            showSlide(currentIndex + 1, "next");
        } else if (swipeDistance > 50) {
            showSlide(currentIndex - 1, "previous");
        }
    });

    carousel.addEventListener("pointercancel", () => {
        pointerStartX = null;
        activePointerId = null;
    });

    carousel.addEventListener("dragstart", (event) => {
        event.preventDefault();
    });

    // Display the initial arrangement
    showSlide(currentIndex);
}



 // ABOUT PAGE SCROLL ANIMATIONS

const animationTargets = [
    {
        element: document.querySelector(".about-page .about-content h1"),
        animation: "about-fade-in"
    },
    {
        element: document.querySelector(".about-page .about-content p"),
        animation: "about-slide-up"
    },
    {
        element: document.querySelector(".about-page .mission-content"),
        animation: "mission-slide-left"
    },
    {
        element: document.querySelector(".about-page .vision-content"),
        animation: "vision-slide-right"
    },
    {
        element: document.querySelector(".about-page #Team h2"),
        animation: "team-zoom-in"
    },
    {
        element: document.querySelector(".about-page #gallery h3"),
        animation: "gallery-fade-in"
    }
];

// Create an observer to detect when elements enter the screen

const animationObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        const target = animationTargets.find(
            item => item.element === entry.target
        );

        if (entry.isIntersecting && target) {

            // Replay the animation whenever the element enters the screen
            entry.target.classList.remove(target.animation);

            // Restart the animation
            void entry.target.offsetWidth;

            entry.target.classList.add(target.animation);

        } else if (target) {

            // Hide the element when it leaves the screen
            entry.target.classList.remove(target.animation);
            entry.target.classList.add("scroll-hidden");

        }

    });

}, {
    threshold: 0.2
});


// Observe each animation element
animationTargets.forEach(item => {

    if (item.element) {
        item.element.classList.add("scroll-hidden");
        animationObserver.observe(item.element);
    }

});
