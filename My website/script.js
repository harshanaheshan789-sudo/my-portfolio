// Testimonial Animation
const testimonials = document.querySelectorAll('.testimonial');
let currentIdx = 0;

function showNextTestimonial() {
    testimonials[currentIdx].classList.remove('active');
    currentIdx = (currentIdx + 1) % testimonials.length;
    testimonials[currentIdx].classList.add('active');
}
setInterval(showNextTestimonial, 4000);

// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const feedback = document.getElementById('feedback');
    
    if(name.length < 3) {
        feedback.innerText = "Please enter a valid name.";
        feedback.style.color = "red";
    } else {
        feedback.innerText = "ස්තූතියි " + name + "! පණිවිඩය සාර්ථකව ලැබුණා.";
        feedback.style.color = "green";
        this.reset();
    }
});