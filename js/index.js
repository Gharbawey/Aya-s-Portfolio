// ========================================
// DOM ELEMENTS
// ========================================
document.addEventListener("DOMContentLoaded", function () {
  initializeAnimations();
  initializeSocialLinks();
  initializeScrollEffects();
  initializeButtons();
  initializeTestimonialCarousel();
  initializeNavbarScroll();
});

// ========================================
// ANIMATIONS INITIALIZATION
// ========================================
function initializeAnimations() {
  // Add animation to elements when they come into view
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "slideUp 0.8s ease-out forwards";
      }
    });
  }, observerOptions);

  // Observe all elements with animation classes
  document.querySelectorAll(".highlight-item, .stat-box").forEach((el) => {
    observer.observe(el);
  });
}

// ========================================
// SOCIAL LINKS INTERACTION
// ========================================
function initializeSocialLinks() {
  const socialLinks = document.querySelectorAll(".social-link");

  socialLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      const social = this.getAttribute("data-social");

      // Only prevent default for placeholder links
      if (href === "#") {
        e.preventDefault();
      }

      // Add ripple effect
      const ripple = document.createElement("div");
      ripple.className = "ripple";
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        width: 20px;
        height: 20px;
        animation: rippleEffect 0.6s ease-out;
      `;
      this.style.position = "relative";
      this.style.overflow = "hidden";
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);

      // Log for real URLs
      if (href !== "#") {
        console.log(`Opening ${social} profile...`);
      }
    });

    // Add hover pulse effect
    link.addEventListener("mouseenter", function () {
      this.style.animation = "pulse 0.6s ease-out";
    });
  });
}

// Add ripple animation
const style = document.createElement("style");
style.textContent = `
  @keyframes rippleEffect {
    0% {
      width: 20px;
      height: 20px;
      opacity: 1;
    }
    100% {
      width: 80px;
      height: 80px;
      opacity: 0;
    }
  }

  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
  }
`;
document.head.appendChild(style);

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
function initializeNavbarScroll() {
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

// ========================================
// SCROLL EFFECTS
// ========================================
function initializeScrollEffects() {
  let ticking = false;

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateScrollEffects();
        ticking = false;
      });
      ticking = true;
    }
  });

  function updateScrollEffects() {
    const navbar = document.querySelector(".navbar");
    const scrollPosition = window.scrollY;

    // Navbar shadow on scroll
    if (scrollPosition > 50) {
      navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.05)";
    }

    // Parallax effect for profile card
    const profileImg = document.querySelector(".profile-img");
    if (profileImg) {
      const rect = profileImg.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (window.innerHeight - rect.top) * 0.1;
        profileImg.style.transform = `translateY(${offset}px)`;
      }
    }
  }
}

// ========================================
// BUTTON INTERACTIONS
// ========================================
function initializeButtons() {
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      // Create ripple effect
      const rippleSpan = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      rippleSpan.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        animation: rippleButtonEffect 0.6s ease-out;
      `;

      this.style.position = "relative";
      this.style.overflow = "hidden";
      this.appendChild(rippleSpan);

      setTimeout(() => rippleSpan.remove(), 600);

      // Handle actual button actions
      const href = this.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });

    // Hover glow effect
    button.addEventListener("mouseenter", function () {
      this.style.filter = "brightness(1.1)";
    });

    button.addEventListener("mouseleave", function () {
      this.style.filter = "brightness(1)";
    });
  });

  // Add button ripple animation
  const buttonStyle = document.createElement("style");
  buttonStyle.textContent = `
    @keyframes rippleButtonEffect {
      0% {
        transform: scale(0);
        opacity: 1;
      }
      100% {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(buttonStyle);
}

// ========================================
// SMOOTH SCROLL BEHAVIOR
// ========================================
function smoothScroll(target) {
  const element = document.querySelector(target);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// ========================================
// COUNTER ANIMATION FOR STATS
// ========================================
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const startTime = Date.now();

  function animate() {
    const now = Date.now();
    const progress = (now - startTime) / duration;

    if (progress < 1) {
      start += increment;
      element.textContent = Math.floor(start);
      requestAnimationFrame(animate);
    } else {
      element.textContent = target;
    }
  }

  animate();
}

// ========================================
// INTERSECTION OBSERVER FOR STATS
// ========================================
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (
        entry.isIntersecting &&
        !entry.target.classList.contains("animated")
      ) {
        const numberElement = entry.target.querySelector(".stat-number");
        if (numberElement) {
          const number = parseInt(numberElement.textContent);
          animateCounter(numberElement, number, 2000);
          entry.target.classList.add("animated");
        }
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-box").forEach((stat) => {
  statsObserver.observe(stat);
});

// ========================================
// MOBILE MENU ANIMATION
// ========================================
const navbarToggler = document.querySelector(".navbar-toggler");
const navbarCollapse = document.querySelector("#navbarNav");

if (navbarToggler) {
  navbarToggler.addEventListener("click", function () {
    navbarCollapse.style.animation = "slideDown 0.3s ease-out";
  });

  // Close menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navbarToggler.click();
    });
  });
}

// Add slide down animation
const mobileStyle = document.createElement("style");
mobileStyle.textContent = `
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(mobileStyle);

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================
// Lazy load images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add("loaded");
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// ========================================
// TESTIMONIALS CAROUSEL
// ========================================
function initializeTestimonialCarousel() {
  const responses = [
    {
      name: "Maryam Taha",
      comment: "احسن حاجة ان انا دخلت واتعرفت على ناس حلوة",
      dateOfJoin: "1/9/2023",
      stillIn: false,
      photo: "images/maryam taha.jpeg",
    },
    {
      name: "Esraa gemaey",
      comment:
        "اشتغلت 5 سنين وصلت لتايتل supervisor لحظي السعيد كنت في مكتب د.اسلام ومديرتي د.نجاه اتعلمت كتير من كل الناس اللي اشتغلت معاهم احلي حاجه الناس واللمه والفلوس طبعا",
      dateOfJoin: "14/10/2020",
      stillIn: false,
      photo: "images/EsraaGamey.jpeg",
    },
    {
      name: "Ayman elatar",
      comment:
        "أجمد وافضل شركه كدا كدا اكتر حاجه بحبها ف سيف لايف إنها عائله واحده بحس الناس كلها مرتبطين وقريبين من بعض جدا...",
      dateOfJoin: "16/09/2023",
      stillIn: true,
      photo: "images/Ayman Osama.jpg",
    },
    {
      name: "Saber fayz hassan",
      comment: "My home ♥️",
      dateOfJoin: "01/08/2019",
      stillIn: true,
      photo: "images/saber fayz.jpeg",
    },
    {
      name: "Youssef hassan",
      comment:
        "شركة محترمة جداً وتجربتي فيها من احلى سنتين قضيتهم في حياتي واكتر حاجة بحبها كانت التيم بتاعي",
      dateOfJoin: "05/09/2023",
      stillIn: false,
      photo: "images/youssef_hassan.jpg",
    },
    {
      name: "Mohamed Sameh",
      comment:
        "مش عايز اقول حاجه كليشيه وانها احسن شركه و كدا بس اكتر حاجه بحبها فيها و عجباني ان احنا ماوصلناش لمرحله الروتين و ان كل يوم في جديد ك شركه احنا كدا كدا شغلنا كل يوم في جديد بس ك شركه كل يوم في جديد مره هنعمل مصنع بعدها هنعمل مصنع تاني فارما بعدها هنشري مكتب جامد جدا ويبقا لينا مقر ده غير كل فتره خد برودكت جديد وهكذا ",
      dateOfJoin: "26/08/2024",
      stillIn: true,
      photo: "images/Mohamed Sameh.jpeg",
    },
    {
      name: "Fatma Elzahraa",
      comment:
        "شركة محترمه طول عمرى بحبها جدا وعمرى ما فكرت امشى منها اتعلمت فيها كتير وصاحبها محترم...",
      dateOfJoin: "10/02/2023",
      stillIn: false,
      photo: "images/Fatma Elzahraa.jpeg",
    },
    {
      name: "Nayera Meshaal",
      comment: "اتعلمت حاجات كتير تيم محترم وشركة محترمة",
      dateOfJoin: "24/08/2024",
      stillIn: true,
      photo: "images/Nayera meshaal.jpeg",
    },
    {
      name: "Marwa Bendary",
      comment: "من الشركات الناجحة في الماركت ودايماً في تطور",
      dateOfJoin: "01/01/2024",
      stillIn: true,
      photo: "images/Marwa bendary.jpeg",
    },
    {
      name: "Mohamed Nabil",
      comment:
        "مدرين كويسين وشركه مش بتختار أي شخص يشتغل فيها لازم حد مناسب ومحترم ومقابل مادي كويس اوي مش موجود ف أي حته غير أن الشركه بتقدر أي مجهود بتعلمو ف الشغل ده عكس أي شركه ",
      dateOfJoin: "01/07/2023",
      stillIn: false,
      photo: "images/Mohamed Nabil.jpg",
    },
    {
      name: "Ali Adel",
      comment:
        "شركه محترمه واكتر حاجه مميزه فيها عامل الترابط والمحبه والتعاون بين كل التيم حقيقي لو اتوفرت العوامل دي بنحس بروح العيله وتبقي صحبه الشركه معانا ف كل أوقاتنا حتي الخروجات العاديه وكلنا بننجح ونكمل بعض كانت تجربتي فيها مميزه وكفايه الصحبه الحلوه ف كل المكاتب اللي لسه مكمله معانا وخصوصا ترابيزتي ،كانت تجربه مميزه بالنسبالي اتعلمت منها كتير، محتاجين بس شويه تركيز ف بعض المواقف اللي بتسبب خساره ناس كفاءه وبتشتغل بضمير",
      dateOfJoin: "01/02/2023",
      stillIn: false,
      photo: "images/Ali A Eid.jpg",
    },
    {
      name: "Mahmoud Elfouly",
      comment:
        "بعتبر سيف لايف بيتي والكيان اللي لقيت نفسي فيه بحبها بكل ما فيها بحلوها ومرها بناسها بكل حاجه فيها حتي فيه ناس كانوا فيها ومشيوا ما زلت علي تواصل معاهم وبحبهم جدا ولولا سيف لايف مكنتش عرفتهم",
      dateOfJoin: "10/02/2023",
      stillIn: true,
      photo: "images/mahmoud elfouly.jpg",
    },
    {
      name: "Ahmed Younes",
      comment: "شركة محترمة وناس محترمة",
      dateOfJoin: "01/06/2024",
      stillIn: true,
      photo: "images/ahmed younis.jpg",
    },
    {
      name: "Nada Hamada",
      comment: "الشركه كويسه ك stability و سالاري والمديرين كويسين",
      dateOfJoin: "25/08/2024",
      stillIn: true,
      photo: "images/Nada hamada.jpeg",
    },
    {
      name: "Mariam Elrashidy",
      comment: "روح ال Family اللي موجوده بينا دايما",
      dateOfJoin: "16/08/2022",
      stillIn: true,
      photo: "images/Mariem Elsayed.jpeg",
    },
    {
      name: "Esraa Morshed",
      comment: "روح حلوه علشان اغلب الناس كويسه وحريصه ع الشغل والنجاح...",
      dateOfJoin: "04/09/2023",
      stillIn: false,
      photo: "images/esraa morshed.jpg",
    },
    {
      name: "Ali Zein Hamed",
      comment: "اكتر حاجه حلوه في سيف لايف الروح الي بين الناس",
      dateOfJoin: "09/03/2023",
      stillIn: true,
      photo: "images/Ali Zain.jpg",
    },
    {
      name: "Zeinab Abdelhakim",
      comment: "شركة كويسة ومكان مناسب لاي حد عايز ينجح او عايز يثبت نفسه...",
      dateOfJoin: "20/02/2023",
      stillIn: true,
      photo: "images/zeinab abdelkreem.jpeg",
    },
    {
      name: "Nada khaled",
      comment: "Being a family",
      dateOfJoin: "26/08/2024",
      stillIn: true,
      photo: "images/nada khaled.jpeg",
    },
    {
      name: "Esraa Mokhtar",
      comment: "سيف لايف بيتى التانى واكتر مكان يشجع عالنجاح...",
      dateOfJoin: "20/02/2023",
      stillIn: true,
      photo: "images/esraa mokhtar.jpeg",
    },
    {
      name: "Kerolos Samouel",
      comment:
        "احلي حاجة في سيف لايف فكرة العيلة بجد والتيم وورك دة مش موجود في اي حتة تاني وكمان ملتزمين بكل كلمة بيوعدوا بيها",
      dateOfJoin: "01/02/2023",
      stillIn: true,
      photo: "images/korolos samir.jpeg",
    },
    {
      name: "Mo'men Ibrahim",
      comment:
        "قد كلمتهم في كل حاجة بيقولوها ومن الشركات اللي بتنجح يوم بعد يوم",
      dateOfJoin: "01/08/2024",
      stillIn: false,
      photo: "images/momen ibrahim.jpeg",
    },
    {
      name: "Mohamed Mahmoud",
      comment:
        "سيف لايف هي مش بس الشغل بالعكس هي البيت والصحبه وهي المكان اللي ربنا جعله سبب في رزقنا مش بس المادي الرزق في الناس اللي عرفناهم فيها وهي النعمه اللي ربنا يحفظها من الزوال",
      dateOfJoin: "21/03/2023",
      stillIn: true,
      photo: "images/mohamed atwa.jpeg",
    },
    {
      name: "Mohamed Abdelhady",
      comment:
        "الحاجه الحلوه في الشركه كلمتهم واحدة معاك من اول يوم ومن اول انترفيو ",
      dateOfJoin: "01/10/2022",
      stillIn: true,
      photo: "images/mohamed abdelhady.jpeg",
    },
    {
      name: "Ahmed Radwan",
      comment:
        "تجربه ممتازه علمتني كتير وقدرت أطور فيها من شخصيتي واتعرفت فيها علي ناس كتير",
      dateOfJoin: "28/08/2024",
      stillIn: true,
      photo: "images/Ahmad Radwan.jpg",
    },
    {
      name: "Heba T'allah Mohamed",
      comment:
        "اكتر حاجة بحبها انه خليتني اعرف واتعلم حاجات كتير عن نفسي ومارست اللي نفسي اعمله من خلالها واتعلمت ان الوقوع من نهاية الدنيا لا عادي اقدر أقف وأبدأ من جديد",
      dateOfJoin: "15/03/2023",
      stillIn: true,
      photo: "images/Hebatullah Muhammad.jpg",
    },
    {
      name: "Rewaa Elhelw",
      comment:
        "مكاني وبيتي  الثاني .. جروث ومكان الشركة بين الشركات بيطور  بسرعة كبيرة اوى عمر ما حد وعدنا بحاجة في سيف لايف واخلف بيها",
      dateOfJoin: "08/08/2020",
      stillIn: true,
      photo: "images/rewaa el helw.jpeg",
    },
  ];

  const track = document.getElementById("carouselTrack");
  const indicatorsContainer = document.getElementById("carouselIndicators");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentSlide = 0;

  // Create carousel slides
  responses.forEach((testimonial, index) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.innerHTML = `
      <div class="testimonial-profile">
        <img 
  src="${getPhotoURL(testimonial.photo)}"
  alt="${testimonial.name}"
  class="testimonial-avatar"
  loading="lazy"
  referrerpolicy="no-referrer"
  onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(
    testimonial.name
  )}&background=00a86b&color=fff&size=200'"
>
        <h3 class="testimonial-name">${testimonial.name}</h3>
        <div class="testimonial-meta">
          <span class="meta-item">
            <i class="fas fa-calendar-alt"></i>
            ${testimonial.dateOfJoin}
          </span>
          <span class="status-badge ${!testimonial.stillIn ? "former" : ""}">
            ${testimonial.stillIn ? "👋 Still With Us" : "🎓 Alumni"}
          </span>
        </div>
        <div class="testimonial-rating">
          <span class="star">★</span>
          <span class="star">★</span>
          <span class="star">★</span>
          <span class="star">★</span>
          <span class="star">★</span>
        </div>
      </div>
      <p class="testimonial-comment">${testimonial.comment}</p>
    `;
    track.appendChild(slide);
  });

  // Create indicators
  responses.forEach((_, index) => {
    const indicator = document.createElement("div");
    indicator.className = `indicator ${index === 0 ? "active" : ""}`;
    indicator.addEventListener("click", () => goToSlide(index));
    indicatorsContainer.appendChild(indicator);
  });

  function getPhotoURL(driveLink) {
    if (!driveLink) return "";

    const match = driveLink.match(/id=([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://lh3.googleusercontent.com/d/${match[1]}=s400-c`;
    }

    return driveLink;
  }

  function goToSlide(index) {
    currentSlide = index;
    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;

    // Update indicators
    document.querySelectorAll(".indicator").forEach((ind, i) => {
      ind.classList.toggle("active", i === index);
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % responses.length;
    goToSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + responses.length) % responses.length;
    goToSlide(currentSlide);
  }

  // Event listeners for navigation buttons
  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    const track = document.getElementById("carouselTrack");
    if (track && track.closest(".testimonials-carousel")) {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    }
  });

  // Auto-advance carousel every 8 seconds
  setInterval(nextSlide, 8000);

  // Touch support for mobile
  let touchStartX = 0;
  const carousel = document.querySelector(".testimonials-carousel");

  if (carousel) {
    carousel.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    carousel.addEventListener("touchend", (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) {
        nextSlide();
      } else if (touchEndX - touchStartX > 50) {
        prevSlide();
      }
    });
  }
}

// ========================================
// HOME SECTION TYPING ANIMATION
// ========================================
const text = "فيها حاجة حلوة";
const typingEl = document.querySelector(".typing-text-arabic");
const dotsEl = document.querySelector(".dots");

let i = 0;
let dots = 0;
let deleting = false;

function loop() {
  if (!deleting) {
    if (i < text.length) {
      typingEl.textContent = text.slice(0, ++i);
    } else if (dots < 3) {
      dotsEl.classList.remove("hidden");
      dotsEl.textContent = ".".repeat(++dots);
    } else {
      deleting = true;
      setTimeout(loop, 1000);
      return;
    }
  } else {
    if (dots > 0) {
      dotsEl.textContent = ".".repeat(--dots);
    } else if (i > 0) {
      typingEl.textContent = text.slice(0, --i);
    } else {
      dotsEl.classList.add("hidden");
      deleting = false;
    }
  }
  setTimeout(loop, deleting ? 60 : 140);
}

document.addEventListener("DOMContentLoaded", loop);

console.log("Portfolio About Section Initialized Successfully! 🎉");

// ========================================
// FEEDBACK FORM HANDLING
// ========================================
function initializeFeedbackForm() {
  const feedbackForm = document.getElementById("feedbackForm");
  const successMessage = document.getElementById("successMessage");
  const photoInput = document.getElementById("feedbackPhoto");
  const commentInput = document.getElementById("feedbackComment");

  if (!feedbackForm) return;

  // Photo file size validation
  photoInput.addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        this.value = "";
      }
    }
  });

  // Comment character count
  commentInput.addEventListener("input", function () {
    const charCount = this.value.length;
    if (charCount < 10) {
      this.style.borderColor = "#ff6b35";
    } else {
      this.style.borderColor = "rgba(0, 168, 107, 0.2)";
    }
  });

  // Form submission
  feedbackForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validate form
    const name = document.getElementById("feedbackName").value.trim();
    const joinDate = document.getElementById("feedbackJoinDate").value;
    const comment = document.getElementById("feedbackComment").value.trim();
    const photoFile = document.getElementById("feedbackPhoto").files[0];
    const stillWorking = document.querySelector(
      'input[name="stillWorking"]:checked'
    );

    if (!name || !joinDate || !comment || !photoFile || !stillWorking) {
      alert("Please fill in all fields");
      return;
    }

    if (comment.length < 10) {
      alert("Comment must be at least 10 characters long");
      return;
    }

    // Hide form and show success message
    feedbackForm.style.opacity = "0";
    feedbackForm.style.transform = "scale(0.95)";
    feedbackForm.style.pointerEvents = "none";
    feedbackForm.style.transition = "all 0.5s ease";

    setTimeout(() => {
      successMessage.classList.remove("hidden");
      successMessage.classList.add("show");

      // Reset form after 3 seconds
      setTimeout(() => {
        feedbackForm.reset();
        feedbackForm.style.opacity = "1";
        feedbackForm.style.transform = "scale(1)";
        feedbackForm.style.pointerEvents = "auto";
        successMessage.classList.remove("show");
        successMessage.classList.add("hidden");

        // Scroll to top of form
        feedbackForm.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 3000);
    }, 500);
  });
}

document.addEventListener("DOMContentLoaded", initializeFeedbackForm);
