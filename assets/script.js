// Phone Menu Toggle
document.addEventListener("DOMContentLoaded", function () {
    let menuToggle = document.querySelector("#menu-toggle");
    let homeHeaderMenuPhone = document.querySelector(".home-header-menu-phone");

    menuToggle.addEventListener("click", function () {
        homeHeaderMenuPhone.classList.toggle('active');
    })
})


// const video = document.getElementById("introVideo");
// const startVideoSection = document.querySelector(".enter-video");
// const container = document.querySelector(".main-container");

// video.loop = false; // Ensure the video does not loop

// video.addEventListener("ended", () => {
//     startVideoSection.style.display = "none"; // Hide the video section
//     container.style.display = "block"; // Show the main container
// });


// text animation
function animatedText() {
    const text = "We are a design and innovation company";
    const target = document.getElementById("banner_heading");

    let i = 0;

    const interval = setInterval(() => {
        if (i < text.length) {
            target.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, 50); // Adjust speed here (100ms per letter)

}

animatedText();


// popup show

function popup() {
    const popbtn = document.querySelector("#popup");
    const popupvideo = document.querySelector("#popupvideo");
    // const homeContainerContent = document.querySelector("#homeContainerContent");
    const homeContainerDark = document.querySelector("#home-container-dark");
    const bannerHeading = document.querySelector("#banner_heading");

    popbtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevents parent click from firing
        popupvideo.style.display = "flex";
        homeContainerDark.style.display = "block";
        bannerHeading.style.display = "none";
    });
    // popupvideo.addEventListener("click", (e) => {
    //     e.stopPropagation();
    //     if (e.target === popupvideo) {
    //         popupvideo.style.display = "none";
    //     }
    // });
    // if (homeContainerContent) {
    //     homeContainerContent.addEventListener("click", () => {
    //         popupvideo.style.display = "none";
    //     });
    // }
    if (homeContainerDark) {
        homeContainerDark.addEventListener("click", () => {
            popupvideo.style.display = "none";
            homeContainerDark.style.display = "none";
            bannerHeading.style.display = "block";
        })
    }
}

popup();

// Active nav button 

let navs = document.querySelectorAll("#home-header-menu li");

navs.forEach(nav => {
    nav.addEventListener("click", () => {

        document.querySelectorAll("#home-header-menu a").forEach(link => {
            link.removeAttribute("id");
        })



        let a = nav.querySelector("a");
        a.setAttribute("id", "navActive");
    })
})

//Active nav button work

let worknavs = document.querySelectorAll("#why-we-do-left-top2 li");

worknavs.forEach(nav => {
    nav.addEventListener("click", () => {

        document.querySelectorAll("#why-we-do-left-top2 a").forEach(link => {
            link.removeAttribute("id");
        })



        let a = nav.querySelector("a");
        a.setAttribute("id", "actives");
    })
})


//Scroll

document.addEventListener("DOMContentLoaded", () => {

    // Reusable scroll binding function
    function setupSmoothScroll(pairs) {
        pairs.forEach(({ buttonSelector, targetSelector }) => {
            const button = document.querySelector(buttonSelector);
            const target = document.querySelector(targetSelector);

            if (button && target) {
                button.addEventListener("click", () => {
                    target.scrollIntoView({ behavior: "smooth" });
                });
            } else {
                console.warn(`Missing element: ${buttonSelector} or ${targetSelector}`);
            }
        });
    }

    // Use the function with as many pairs as you need
    setupSmoothScroll([
        { buttonSelector: ".whatWeDoWebBTN", targetSelector: "#why-we-do" },
        { buttonSelector: ".workWebBTN", targetSelector: "#work2" },
        { buttonSelector: ".aboutWebBTN", targetSelector: "#about" },
        { buttonSelector: ".contactWebBTN", targetSelector: "#contact" },
        { buttonSelector: ".whyWeDoPhoneBTN", targetSelector: "#why-we-do" },
        { buttonSelector: ".workPhoneBTN", targetSelector: "#work2" },
        { buttonSelector: ".workPhoneBTN", targetSelector: "#work" },
        { buttonSelector: ".aboutusPhoneBTN", targetSelector: "#about" },
        { buttonSelector: ".contactPhoneBTN", targetSelector: "#contact" },
        { buttonSelector: ".contentBTN", targetSelector: "#content" },
        { buttonSelector: ".creativeBTN", targetSelector: "#creative" },
        { buttonSelector: ".ongroundBTN", targetSelector: "#onGround" },
        // Add more here
    ]);
});

// why-we-do
// function clickCome() {
//     const clickBtn = document.querySelector("#why-we-do-click-btn");
//     const comePart = document.querySelector("#why-we-do-come");

//     clickBtn.addEventListener("click", () => {
//         if(comePart.style.right === "0px") {
//             comePart.style.right = "-450px";
//             clickBtn.style.transform = "rotate(180deg)";
//         } else {
//             comePart.style.right = "0px";
//             clickBtn.style.transform = "rotate(0deg)";
//         }
//     });
// }

// clickCome();

function clickSlider(btn, slider) {
    if (btn && slider) {
        let a = document.querySelector(btn);
        let b = document.querySelector(slider);

        a.addEventListener("click", () => {
            if (b.style.right === "0px") {
                b.style.right = "-750px";
                a.style.transform = "rotate(180deg)";
            } else {
                b.style.right = "0px";
                a.style.transform = "rotate(0deg)";
            }
        });
    }
}

clickSlider("#why-we-do-click-btn", "#why-we-do-come");
clickSlider("#content-click-btn", "#content-right");
clickSlider("#creative-click-btn", "#creative-slider");
clickSlider("#onGroundBTN", "#onGround_slider");
clickSlider("#menu-toggle", "#home-header-menu-phone");

// work popup

//    function workPopup(elementId, imageUrl) {
//     const item = document.getElementById(elementId);
//     const popupImg = document.querySelector("#work-popup img");
//     const dark = document.getElementById("work-dark");
//     const popup = document.getElementById("work-popup");

//     if (!item || !popupImg || !dark || !popup) {
//         console.error("Missing DOM elements");
//         return;
//     }

//     item.addEventListener("click", () => {
//         popupImg.src = imageUrl;
//         popupImg.alt = elementId;
//         dark.style.display = "block";
//         popup.style.display = "block";
//     });

//     // Close popup when clicking on the overlay
//     if (!dark.dataset.bound) {
//         dark.addEventListener("click", () => {
//             dark.style.display = "none";
//             popup.style.display = "none";
//         });
//         dark.dataset.bound = "true";
//     }
// }

// // Wait for the DOM to load before binding
// document.addEventListener("DOMContentLoaded", () => {
//     workPopup("max", "./assets/image/work/2-03.png");
//     workPopup("hpcl", "./assets/image/work/hpcl.jpg");
//     workPopup("bpcl", "./assets/image/work/bpcl.jpg");
//     workPopup("audi", "./assets/image/work/audi.jpg");
//     workPopup("jeep", "./assets/image/work/jeep.png");
//     workPopup("renault", "./assets/image/work/2-04.png");
//     workPopup("taj", "./assets/image/work/cable.png");
//     workPopup("fuse", "./assets/image/work/fuse.png");
//     workPopup("club", "./assets/image/work/2-05.png");
//     workPopup("idra", "./assets/image/work/idra.png");
//     workPopup("ibwa", "./assets/image/work/ibwa.png");
//     workPopup("jk", "./assets/image/work/2-07.png");
//     workPopup("green", "./assets/image/work/2-06.png");
// });

// document.addEventListener("DOMContentLoaded", () => {
//     const popupImg = document.querySelector("#work-popup img");
//     const dark = document.getElementById("work-dark");
//     const popup = document.getElementById("work-popup");

//     const imageMap = {
//         cybles: "Cyble.jpg",
//         fuse: "Fuse.jpg",
//         club: "Club Vistara.jpg",
//         ibwa: "IBWA.jpg",
//         jk: "JK Tyre.jpg",
//         green: "Green Panel.jpg",
//         max: "Max kid  Festival.jpg",
//         idra: "IDRA.jpg",
//         avery: "AD.jpg",
//         audi: "Audi 01.jpg",
//         jeep: "Jeep.jpg",
//         renault: "Renault.jpg",
//         hpcl: "HPCL.jpg",
//         bpcl: "BPCL.jpg",
//         taj: "Taj Maotsav.jpg",
//     };

//     document.querySelectorAll(".clickable").forEach((item) => {
//         const id = item.id;
//         if (imageMap[id]) {
//             item.addEventListener("click", () => {
//                 popupImg.src = `./assets/image/Photo collage/Photo collage/${imageMap[id]}`;
//                 dark.style.display = "block";
//                 popup.style.display = "block";
//             });
//         }
//     });

document.addEventListener("DOMContentLoaded", () => {
    const popupImg = document.querySelector("#work-popup img");
    const dark = document.getElementById("work-dark");
    const popup = document.getElementById("work-popup");

    const imageMap = {
        cybles: "Cyble.jpg",
        fuse: "Fuse.jpg",
        club: "Club Vistara.jpg",
        ibwa: "IBWA.jpg",
        jk: "JK Tyre.jpg",
        green: "Green Panel.jpg",
        max: "Max kid  Festival.jpg",
        idra: "IDRA.jpg",
        avery: "AD.jpg",
        audi: "Audi 01.jpg",
        jeep: "Jeep.jpg",
        renault: "Renault.jpg",
        hpcl: "HPCL.jpg",
        bpcl: "BPCL.jpg",
        taj: "Taj Maotsav.jpg",
    };

    document.querySelectorAll(".clickable").forEach((item) => {
        const id = item.id;
        if (imageMap[id]) {
            item.addEventListener("click", () => {
                popupImg.src = `./assets/images/photocollage/${imageMap[id]}`;
                dark.style.display = "block";
                popup.style.display = "block";

                // ✅ Stop carousel when popup opens
                workCarousel.trigger('stop.owl.autoplay');
            });
        }
    });

    // ✅ Close popup on dark background click
    dark.addEventListener("click", () => {
        dark.style.display = "none";
        popup.style.display = "none";

        // ✅ Resume carousel when popup closes
        workCarousel.trigger('play.owl.autoplay');
    });
});




    // Overlay close
    if (!dark.dataset.bound) {
        dark.addEventListener("click", () => {
            dark.style.display = "none";
            popup.style.display = "none";
        });
        dark.dataset.bound = "true";
    }
;