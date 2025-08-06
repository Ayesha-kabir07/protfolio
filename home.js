// Smooth scroll function
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

// Animate progress bars on load
  window.addEventListener('DOMContentLoaded', () => {
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
      const width = bar.getAttribute('data-width');
      setTimeout(() => {
        bar.style.width = width;
      }, 100);
    });
  });


 document.getElementById("readMoreBtn").addEventListener("click", function (e) {
    e.preventDefault();

    // Hide blog section
    document.getElementById("blog").style.display = "none";

    // Show resume section
    document.getElementById("web-dev-resume").style.display = "block";
  });

  document.getElementById("closeResumeBtn").addEventListener("click", function () {
    // Hide resume section
    document.getElementById("web-dev-resume").style.display = "none";

    // Show blog section again
    document.getElementById("blog").style.display = "block";
  });

    

  window.addEventListener('scroll', () => {
  const image = document.querySelector('.home-img');
  const aboutSection = document.querySelector('.about-section');
  const aboutLeft = document.querySelector('.about-left');

  const windowHeight = window.innerHeight;
  const aboutRect = aboutSection.getBoundingClientRect();
  const aboutLeftRect = aboutLeft.getBoundingClientRect();

  // Initial image position (on home section)
  const startTop = 150; // px
  const startRightPercent = 9;
  const startRightPx = window.innerWidth * startRightPercent / 180;
  const currentLeft = window.innerWidth - startRightPx;

  // Target position near about-left
  const targetLeft = aboutLeftRect.left + 20;
  const scrollY = window.scrollY || window.pageYOffset;
  const targetTop = aboutLeftRect.top + scrollY;

  const moveX = targetLeft - currentLeft;
  const moveY = (targetTop - startTop - scrollY);

  // Trigger point (when about section starts appearing)
  const triggerPoint = windowHeight * 0.9;
  let progress = 0;

  if (aboutRect.top < triggerPoint && aboutRect.bottom > 100) {
    progress = (triggerPoint - aboutRect.top) / triggerPoint;
    if (progress > 1) progress = 1;
  } else if (aboutRect.bottom <= 100) {
    // Scroll ne about se bhi neeche chala gaya — lock image at target
    progress = 1;
  }

  // When above about section — reset to home
  if (aboutRect.top > windowHeight) {
    progress = 0;
  }

  const translateX = moveX * progress;
  const translateY = moveY * progress;

  image.style.position = 'fixed';
  image.style.top = startTop + 'px';
  image.style.right = startRightPercent + '%';
  image.style.transform = `translate(${translateX}px, ${translateY}px)`;
});
