let links = document.querySelectorAll(".nav-links a ");
let sections = document.querySelectorAll( "#hero-section, #about, #portfolio, #experience, #testimonials, #contact");
let themBtn= document.getElementById("theme-toggle-button");
let htmlElement = document.documentElement;
let fiterButtons = document.querySelectorAll(".portfolio-filter");
let profileItem = document.querySelectorAll(".portfolio-item");

window.addEventListener("scroll" , function(){
    let currentSection= "";
    for (let i =0 ; i< sections.length;i++)
    {
        let mySection = sections[i];
        let sectionTop =mySection.offsetTop;
        if(window.scrollY>=sectionTop)
        {
            currentSection = mySection.getAttribute("id");
        }
    }

    for (let i =0 ; i<links.length;i++)
    {
        let myLinks = links[i];
        myLinks.classList.remove("active")
        if(myLinks.getAttribute("href")==="#" + currentSection)
        {
            myLinks.classList.add("active")
        }
    }
})

themBtn.addEventListener("click" , function(){
    htmlElement.classList.toggle("dark")
})


for (let i=0 ; i<fiterButtons.length;i++)
{
    let button = fiterButtons[i];
    button.addEventListener("click" , function()
{
    let seclectBtn = button.getAttribute("data-filter")
    for (let i =0 ; i<profileItem.length;i++)
    {
        let item = profileItem[i];
        let itemCtegory = item.getAttribute("data-category");
        if(seclectBtn==="all" || seclectBtn===itemCtegory)
        {
            item.style.display = "block";
                item.classList.add("show-item");

        }
        else 
        {
            item.style.display="none";
        item.classList.remove("show-item");

        }
    }
    for(let i =0 ; i<fiterButtons.length;i++)
    {
        fiterButtons[i].classList.remove("active");
    }
    button.classList.add("active")

})
}




let testimonialsCarousel = document.getElementById("testimonials-carousel");
let testimonialCards = document.querySelectorAll(".testimonial-card");

let nextBtn = document.getElementById("next-testimonial");
let prevBtn = document.getElementById("prev-testimonial");

let indicators = document.querySelectorAll(".carousel-indicator");


let currentIndex = 0;



function getVisibleCards() {
    if (window.innerWidth >= 1024) {
        return 3;
    }
    else if (window.innerWidth >= 640) {
        return 2;
    }
    else {
        return 1;
    }
}



function updateCarousel() {

    let visibleCards = getVisibleCards();

    let maxIndex = testimonialCards.length - visibleCards;

    if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
    }

    if (currentIndex < 0) {
        currentIndex = 0;
    }

    let cardWidth = testimonialCards[0].offsetWidth;

    testimonialsCarousel.style.transform =
        `translateX(${currentIndex * cardWidth}px)`;



    for (let i = 0; i < indicators.length; i++) {

        indicators[i].classList.remove("bg-accent");
        indicators[i].classList.add("bg-slate-400");

        if (i === currentIndex) {
            indicators[i].classList.remove("bg-slate-400");
            indicators[i].classList.add("bg-accent");
        }
    }
}

nextBtn.addEventListener("click", function () {

    let maxIndex = testimonialCards.length - getVisibleCards();

    if (currentIndex < maxIndex) {
        currentIndex++;
    }
    else {
        currentIndex = 0;
    }

    updateCarousel();
});



prevBtn.addEventListener("click", function () {

    let maxIndex = testimonialCards.length - getVisibleCards();

    if (currentIndex > 0) {
        currentIndex--;
    }
    else {
        currentIndex = maxIndex;
    }

    updateCarousel();
});



for (let i = 0; i < indicators.length; i++) {

    indicators[i].addEventListener("click", function () {

        currentIndex = Number(indicators[i].getAttribute("data-index"));

        updateCarousel();
    });
}



window.addEventListener("resize", function () {
    updateCarousel();
});



 
let settingsToggleBtn = document.getElementById("settings-toggle");
let settingsSidebar = document.getElementById("settings-sidebar");
let closeSettingsBtn = document.getElementById("close-settings");

let fontOptions = document.querySelectorAll(".font-option");
let themeColorsGrid = document.getElementById("theme-colors-grid");
let resetSettingsBtn = document.getElementById("reset-settings");



settingsToggleBtn.addEventListener("click", function () {

    settingsSidebar.classList.remove("translate-x-full");

    settingsSidebar.setAttribute("aria-hidden", "false");

    settingsToggleBtn.setAttribute("aria-expanded", "true");

});



closeSettingsBtn.addEventListener("click", function () {

    settingsSidebar.classList.add("translate-x-full");

    settingsSidebar.setAttribute("aria-hidden", "true");

    settingsToggleBtn.setAttribute("aria-expanded", "false");

});



function setFont(fontName) {

    document.body.classList.remove(
        "font-alexandria",
        "font-tajawal",
        "font-cairo"
    );

    document.body.classList.add("font-" + fontName);

    for (let i = 0; i < fontOptions.length; i++) {

        fontOptions[i].classList.remove("active");

        fontOptions[i].style.borderColor = "";

        if (fontOptions[i].getAttribute("data-font") === fontName) {

            fontOptions[i].classList.add("active");

            fontOptions[i].style.borderColor = "var(--color-accent)";

            fontOptions[i].setAttribute("aria-checked", "true");

        } else {

            fontOptions[i].setAttribute("aria-checked", "false");

        }

    }

    localStorage.setItem("selectedFont", fontName);

}



for (let i = 0; i < fontOptions.length; i++) {

    fontOptions[i].addEventListener("click", function () {

        let selectedFont = this.getAttribute("data-font");

        setFont(selectedFont);

    });

}



let themeColors = [

    {
        primary: "#06b6d4",
        secondary: "#0ea5e9",
        accent: "#22d3ee"
    },

    {
        primary: "#10b981",
        secondary: "#14b8a6",
        accent: "#2dd4bf"
    },

    {
        primary: "#ec4899",
        secondary: "#f43f5e",
        accent: "#fb7185"
    },

    {
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#a5b4fc"
    },

    {
        primary: "#f59e0b",
        secondary: "#eab308",
        accent: "#fbbf24"
    },

    {
        primary: "#f472b6",
        secondary: "#ec4899",
        accent: "#fb7185"
    }

];



for (let i = 0; i < themeColors.length; i++) {

    let colorButton = document.createElement("button");

    colorButton.className =
        "w-10 h-10 rounded-full border-2 border-transparent cursor-pointer transition-all";

    colorButton.style.backgroundColor = themeColors[i].primary;

    colorButton.setAttribute("type", "button");


    colorButton.setAttribute("data-color-index", i);

    themeColorsGrid.appendChild(colorButton);

    colorButton.addEventListener("click", function () {

        let colorIndex = Number(this.getAttribute("data-color-index"));

        applyThemeColors(themeColors[colorIndex]);

    });

}



let colorButtons = document.querySelectorAll("#theme-colors-grid button");



function applyThemeColors(color) {

    document.documentElement.style.setProperty(
        "--color-primary",
        color.primary
    );

    document.documentElement.style.setProperty(
        "--color-secondary",
        color.secondary
    );

    document.documentElement.style.setProperty(
        "--color-accent",
        color.accent
    );

    for (let i = 0; i < colorButtons.length; i++) {

        colorButtons[i].style.boxShadow = "none";

    }

    for (let i = 0; i < themeColors.length; i++) {

        if (themeColors[i].primary === color.primary) {

            colorButtons[i].style.boxShadow =
                "0 0 0 3px var(--color-accent)";

        }

    }

    localStorage.setItem("selectedColors", JSON.stringify(color));

}



resetSettingsBtn.addEventListener("click", function () {

    setFont("tajawal");

    applyThemeColors(themeColors[0]);

});



let savedFont = localStorage.getItem("selectedFont");

let savedColors = localStorage.getItem("selectedColors");

if (savedFont !== null) {

    setFont(savedFont);

} else {

    setFont("tajawal");

}

if (savedColors !== null) {

    applyThemeColors(JSON.parse(savedColors));

} else {

    applyThemeColors(themeColors[0]);

}



let scrollTopBtn = document.getElementById("scroll-to-top");


window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        scrollTopBtn.classList.remove("opacity-0", "invisible");

        scrollTopBtn.classList.add("opacity-100", "visible");

    } else {

        scrollTopBtn.classList.remove("opacity-100", "visible");

        scrollTopBtn.classList.add("opacity-0", "invisible");

    }

});



scrollTopBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
