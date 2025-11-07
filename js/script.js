let currentSlideIndex = 0;

function showSlide(index) {
  // get access
  const slides = document.getElementsByClassName("slide");
  console.log(slides);

  const dots = document.getElementsByClassName("dots");
  console.log(dots);

  // a condition to reset the first slide when iam clicking next-btn on last slide
  if (index >= slides.length) {
    currentSlideIndex = 0;
  }

  // a condition to reset the first slide when iam clicking prev-btn on 1st slide
  if (index < 0) {
    currentSlideIndex = slides.length - 1;
  }

  // looping through
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  //
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" dot-active", "");
  }

  slides[currentSlideIndex].style.display = "block";
  // console.log(dots[currentSlideIndex].className);

  dots[currentSlideIndex].className += " dot-active"; // dot dot-active
}

function changeSlide(n) {
  showSlide((currentSlideIndex += n));
}

function currentSlide(n) {
  showSlide((currentSlideIndex = n));
}

showSlide(currentSlideIndex);
