// =====================================
// 1. MOBILE NAVIGATION
// =====================================
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menu-toggle");

if (navbar && menuToggle) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("show");

        const isOpen = navbar.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// =====================================
// 2. BOOKING MODAL
// =====================================

const bookingModal = document.getElementById("booking-modal");
const closeModal = document.getElementById("close-modal");
const bookingForm = document.getElementById("booking-form");

const roomName = document.getElementById("room-name");
const bookingMessage = document.getElementById("booking-message");

const bookButtons = document.querySelectorAll(".book-btn");


// Open the booking modal

bookButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (!bookingModal || !roomName || !bookingForm) {
            return;
        }

        const selectedRoom = button.dataset.room;

        bookingForm.reset();

        roomName.value = selectedRoom;

        if (bookingMessage) {
            bookingMessage.textContent = "";
        }

        bookingModal.classList.add("show");

    });

});


// Close the modal

function closeBookingModal() {

    if (bookingModal) {
        bookingModal.classList.remove("show");
    }

}


if (closeModal) {

    closeModal.addEventListener("click", closeBookingModal);

}


// Close modal when clicking outside

if (bookingModal) {

    bookingModal.addEventListener("click", function (event) {

        if (event.target === bookingModal) {
            closeBookingModal();
        }

    });

}


// Submit booking form

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const guestName = document.getElementById("guest-name").value;

        const selectedRoom = roomName.value;

        if (bookingMessage) {

            bookingMessage.textContent =
                "Thank you, " + guestName +
                "! Your booking request for " +
                selectedRoom + " has been received.";

        }

        bookingForm.reset();

    });

}


// Close modal using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeBookingModal();
    }

});


// =====================================
// 3. ROOMS IMAGE SLIDER
// =====================================

const roomsTrack = document.getElementById("roomsTrack");

const roomCards = document.querySelectorAll(".rooms-card");

const prevRoom = document.getElementById("prevRoom");

const nextRoom = document.getElementById("nextRoom");

const sliderDots = document.getElementById("sliderDots");

let currentRoom = 0;


// Only run slider code when room cards exist

if (roomsTrack && roomCards.length > 0) {

    // Create one dot for each room

    if (sliderDots) {

        roomCards.forEach(function (card, index) {

            const dot = document.createElement("button");

            dot.classList.add("slider-dot");

            dot.setAttribute("aria-label", "Go to room " + (index + 1));

            dot.addEventListener("click", function () {

                currentRoom = index;

                updateSlider();

            });

            sliderDots.appendChild(dot);

        });

    }


    // Update the slider position

    function updateSlider() {

        roomsTrack.style.transform =
            `translateX(-${currentRoom * 100}%)`;


        // Update active dot

        if (sliderDots) {

            const dots = sliderDots.querySelectorAll(".slider-dot");

            dots.forEach(function (dot, index) {

                dot.classList.toggle(
                    "active",
                    index === currentRoom
                );

            });

        }

    }


    // Move to the next room

    function nextSlide() {

        currentRoom++;

        if (currentRoom >= roomCards.length) {
            currentRoom = 0;
        }

        updateSlider();

    }


    // Move to the previous room

    function previousSlide() {

        currentRoom--;

        if (currentRoom < 0) {
            currentRoom = roomCards.length - 1;
        }

        updateSlider();

    }


    // Next arrow

    if (nextRoom) {

        nextRoom.addEventListener("click", nextSlide);

    }


    // Previous arrow

    if (prevRoom) {

        prevRoom.addEventListener("click", previousSlide);

    }


    // Support keyboard arrow keys when slider is focused

    const roomsSlider = document.getElementById("roomsSlider");

    if (roomsSlider) {

        roomsSlider.addEventListener("keydown", function (event) {

            if (event.key === "ArrowRight") {
                nextSlide();
            }

            if (event.key === "ArrowLeft") {
                previousSlide();
            }

        });

    }


    // Support swiping on phones and tablets

    let touchStartX = 0;

    let touchEndX = 0;

    const roomsViewport = document.querySelector(".rooms-viewport");

    if (roomsViewport) {

        roomsViewport.addEventListener("touchstart", function (event) {

            touchStartX = event.changedTouches[0].screenX;

        }, { passive: true });


        roomsViewport.addEventListener("touchend", function (event) {

            touchEndX = event.changedTouches[0].screenX;

            const swipeDistance = touchStartX - touchEndX;

            if (Math.abs(swipeDistance) > 50) {

                if (swipeDistance > 0) {
                    nextSlide();
                } else {
                    previousSlide();
                }

            }

        }, { passive: true });

    }


    // Show the first room when the page loads

    updateSlider();

}
