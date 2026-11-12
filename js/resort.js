const navbar = document.getElementById("navbar");

const bookingModal = document.getElementById("booking-modal");

const closeModal = document.getElementById("close-modal");

const roomName = document.getElementById("room-name");

const bookingForm = document.getElementById("booking-form");
const menuToggle = document.getElementById("menu-toggle");


const bookingMessage = document.getElementById("booking-message");


// MOBILE NAVIGATION

menuToggle.addEventListener("click", function() {

    navbar.classList.toggle("show");

    const isOpen = navbar.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// OPEN BOOKING MODAL

const bookButtons = document.querySelectorAll(".book-btn");

bookButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedRoom = button.dataset.room;

        roomName.value = selectedRoom;

        bookingMessage.textContent = "";

        bookingForm.reset();

        roomName.value = selectedRoom;

        bookingModal.classList.add("show");

    });

});


// CLOSE BOOKING MODAL

closeModal.addEventListener("click", function() {

    bookingModal.classList.remove("show");

});


// CLOSE MODAL WHEN CLICKING OUTSIDE

bookingModal.addEventListener("click", function(event) {

    if (event.target === bookingModal) {

        bookingModal.classList.remove("show");

    }

});


// SUBMIT BOOKING FORM

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const guestName = document.getElementById("guest-name").value;

    const selectedRoom = roomName.value;

    bookingMessage.textContent =
        "Thank you, " + guestName +
        "! Your booking request for " +
        selectedRoom + " has been received.";

    bookingForm.reset();

});


// CLOSE MODAL WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        bookingModal.classList.remove("show");

    }

});



