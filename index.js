const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if(navbar.classList.contains("active")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
    }else{
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    }

});

const videos = document.querySelectorAll(".bg-video");
let current = 0;

videos.forEach(video => {
    video.pause();
});

videos[0].play();

setInterval(() => {

    videos[current].classList.remove("active");
    videos[current].pause();

    current = (current + 1) % videos.length;

    videos[current].classList.add("active");

    videos[current].currentTime = 0;
    videos[current].play();

}, 8000);

AOS.init({
    duration: 1200,
    once: true,
    offset: 100
});

const counters = document.querySelectorAll('.counter');

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.innerText;
        let count = 0;

        const updateCount = () => {

            const increment = target / 100;

            if(count < target){
                count += increment;
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(updateCount);
            }
            else{
                counter.innerText = target;
            }
        };

        updateCount();
    });
};

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            startCounter();
            observer.disconnect();
        }

    });

},{threshold:0.5});

observer.observe(
document.querySelector('.achievement')
);

const track = document.querySelector('.feedback-track');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;
const totalSlides = dots.length;

function showSlide(index){

    track.style.transform =
    `translateX(-${index * 100}%)`;

    dots.forEach(dot =>
        dot.classList.remove('active')
    );

    dots[index].classList.add('active');
}

dots.forEach((dot,index)=>{

    dot.addEventListener('click',()=>{

        currentSlide = index;
        showSlide(currentSlide);

    });

});

setInterval(()=>{

    currentSlide++;

    if(currentSlide >= totalSlides){
        currentSlide = 0;
    }

    showSlide(currentSlide);

},4000);


  document.querySelector(".subscribe-form button").addEventListener("click", function () {
    
    const emailInput = document.querySelector(".subscribe-form input");
    const email = emailInput.value.trim();

    // Email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check empty
    if (email === "") {
      alert("Please enter your email");
      return;
    }

    // Check format
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    // Success
    alert("Subscribed successfully!");
    window.location.href = "404.html";
  });
