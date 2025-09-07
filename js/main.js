$(document).ready(function () {
  // Theme Toggle Functionality
  const themeToggle = $("#themeToggle");
  const body = $("body");

  // Check for saved theme preference or default to 'light'
  const currentTheme = localStorage.getItem("theme") || "light";
  body.attr("data-theme", currentTheme);

  themeToggle.on("click", function () {
    const currentTheme = body.attr("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    body.attr("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    // Add a small animation effect
    $(this)
      .addClass("animate")
      .delay(300)
      .queue(function () {
        $(this).removeClass("animate").dequeue();
      });
  });

  // Smooth Scrolling Navigation
  $(".nav-link, .dropdown-item").on("click", function (e) {
    const href = $(this).attr("href");
    if (href && href.startsWith("#")) {
      e.preventDefault();

      const target = $(href);
      if (target.length) {
        // Remove active class from all nav links
        $(".nav-link").removeClass("active");
        // Add active class to clicked nav link
        $(this).addClass("active");

        // Smooth scroll to target
        $("html, body").animate(
          {
            scrollTop: target.offset().top - 70,
          },
          800,
          "easeInOutQuart"
        );
      }

      // Close mobile menu if open
      $(".navbar-collapse").collapse("hide");
    }
  });

  // Update active nav link on scroll
  $(window).on("scroll", function () {
    const scrollPos = $(window).scrollTop() + 100;

    $("section").each(function () {
      const section = $(this);
      const sectionTop = section.offset().top;
      const sectionHeight = section.outerHeight();
      const sectionId = section.attr("id");

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        $(".nav-link").removeClass("active");
        $(`.nav-link[href="#${sectionId}"]`).addClass("active");
      }
    });
  });

  // Quick Access Toggle Functionality
  $(".toggle-buttons .btn").on("click", function () {
    const targetId = $(this).data("target");

    // Remove active class from all buttons and content
    $(".toggle-buttons .btn").removeClass("active");
    $(".content-item").removeClass("active");

    // Add active class to clicked button and corresponding content
    $(this).addClass("active");
    $(`#${targetId}`).addClass("active");

    // Add a subtle animation
    $(this)
      .addClass("pulse")
      .delay(200)
      .queue(function () {
        $(this).removeClass("pulse").dequeue();
      });
  });

  // Animated Counter Function
  function animateCounters() {
    $(".stat-number").each(function () {
      const $this = $(this);
      const target = parseInt($this.data("target"));
      const current = parseInt($this.text()) || 0;

      if (current < target) {
        const increment = Math.ceil((target - current) / 20);
        const newValue = Math.min(current + increment, target);
        $this.text(newValue);

        if (newValue < target) {
          setTimeout(function () {
            animateCounters();
          }, 50);
        }
      }
    });
  }

  // Trigger counter animation when stats section comes into view
  function checkStatsVisibility() {
    const statsSection = $("#about");
    if (statsSection.length) {
      const sectionTop = statsSection.offset().top;
      const sectionHeight = statsSection.outerHeight();
      const windowTop = $(window).scrollTop();
      const windowHeight = $(window).height();

      if (
        windowTop + windowHeight > sectionTop + 100 &&
        !statsSection.hasClass("animated")
      ) {
        statsSection.addClass("animated");
        animateCounters();
      }
    }
  }

  $(window).on("scroll", checkStatsVisibility);

  // Design Filter Functionality
  $(".category-filter .btn").on("click", function () {
    const filter = $(this).data("filter");

    // Update active button
    $(".category-filter .btn").removeClass("active");
    $(this).addClass("active");

    // Filter designs
    if (filter === "all") {
      $(".design-card").parent().show();
    } else {
      $(".design-card").parent().hide();
      $(`.design-card[data-category="${filter}"]`).parent().show();
    }
  });

  // Search Functionality
  $("#designSearch").on("input", function () {
    const searchTerm = $(this).val().toLowerCase();

    $(".design-card").each(function () {
      const title = $(this).find(".card-title").text().toLowerCase();
      const description = $(this).find(".card-text").text().toLowerCase();

      if (title.includes(searchTerm) || description.includes(searchTerm)) {
        $(this).parent().show();
      } else {
        $(this).parent().hide();
      }
    });
  });

  $("#designSort").on("change", function () {
    const sortValue = $(this).val();
    let sortedDesigns = [...currentDesigns]; // clone current list

    if (sortValue === "name") {
      sortedDesigns.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === "price-low") {
      sortedDesigns.sort((a, b) => a.price - b.price);
    } else if (sortValue === "price-high") {
      sortedDesigns.sort((a, b) => b.price - a.price);
    } else if (sortValue === "style") {
      sortedDesigns.sort((a, b) => a.style.localeCompare(b.style));
    }

    populateDesigns(sortedDesigns);
  });

  // Product Search
  $("#productSearch").on("input", function () {
    const searchTerm = $(this).val().toLowerCase();

    $(".product-card").each(function () {
      const title = $(this).find(".card-title").text().toLowerCase();
      const description = $(this).find(".card-text").text().toLowerCase();

      if (title.includes(searchTerm) || description.includes(searchTerm)) {
        $(this).parent().show();
      } else {
        $(this).parent().hide();
      }
    });
  });

  // Product Category Filter
  $(".category-card").on("click", function () {
    const category = $(this).data("category");

    // Highlight selected category
    $(".category-card").removeClass("active");
    $(this).addClass("active");

    // Filter products
    $(".product-card").each(function () {
      const productCategory = $(this).data("category");
      if (productCategory === category) {
        $(this).parent().show();
      } else {
        $(this).parent().hide();
      }
    });

    // Scroll to products
    $("html, body").animate(
      {
        scrollTop: $("#productsGrid").offset().top - 100,
      },
      500
    );
  });

  // Price Filter
  $("#priceFilter").on("change", function () {
    const priceRange = $(this).val();

    $(".product-card").each(function () {
      const price = parseInt(
        $(this).find(".product-price").text().replace("$", "").replace(",", "")
      );
      let show = true;

      if (priceRange === "0-100" && price > 100) show = false;
      if (priceRange === "100-500" && (price < 100 || price > 500))
        show = false;
      if (priceRange === "500-1000" && (price < 500 || price > 1000))
        show = false;
      if (priceRange === "1000+" && price < 1000) show = false;

      if (show) {
        $(this).parent().show();
      } else {
        $(this).parent().hide();
      }
    });
  });

  // Rating Filter
  $("#ratingFilter").on("change", function () {
    const minRating = parseInt($(this).val());

    $(".product-card").each(function () {
      const rating = $(this).find(".product-rating").data("rating");

      if (!minRating || rating >= minRating) {
        $(this).parent().show();
      } else {
        $(this).parent().hide();
      }
    });
  });

  // Wishlist Functionality
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  function updateWishlistCount() {
    $("#wishlistCount").text(wishlist.length);
  }

  function updateWishlistDisplay() {
    const wishlistItems = $("#wishlistItems");

    if (wishlist.length === 0) {
      wishlistItems.html('<p class="text-muted">No items in wishlist yet.</p>');
    } else {
      let html = "";
      wishlist.forEach((item) => {
        html += `
                    <div class="wishlist-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="wishlist-item-info">
                            <h6>${item.name}</h6>
                            <p>${item.price}</p>
                        </div>
                        <button class="remove-wishlist" data-id="${item.id}">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `;
      });
      wishlistItems.html(html);
    }
  }

  // Add to wishlist
  $(document).on("click", ".wishlist-btn", function () {
    const productCard = $(this).closest(".product-card");
    const productId = productCard.data("id");
    const productName = productCard.find(".card-title").text();
    const productPrice = productCard.find(".product-price").text();
    const productImage = productCard.find("img").attr("src");

    const existingIndex = wishlist.findIndex((item) => item.id === productId);

    if (existingIndex === -1) {
      // Add to wishlist
      wishlist.push({
        id: productId,
        name: productName,
        price: productPrice,
        image: productImage,
      });
      $(this).addClass("active");
    } else {
      // Remove from wishlist
      wishlist.splice(existingIndex, 1);
      $(this).removeClass("active");
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
    updateWishlistDisplay();
  });

  // Remove from wishlist
  $(document).on("click", ".remove-wishlist", function () {
    const productId = $(this).data("id");
    wishlist = wishlist.filter((item) => item.id !== productId);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
    updateWishlistDisplay();

    // Update wishlist button state
    $(`.wishlist-btn[data-id="${productId}"]`).removeClass("active");
  });

  // Initialize wishlist
  updateWishlistCount();
  updateWishlistDisplay();

  // Mark wishlist items as active
  wishlist.forEach((item) => {
    $(`.product-card[data-id="${item.id}"] .wishlist-btn`).addClass("active");
  });

  // Rating Stars Functionality
  $(".rating-stars i").on("click", function () {
    const rating = $(this).data("rating");

    $(".rating-stars i").removeClass("active");
    for (let i = 1; i <= rating; i++) {
      $(`.rating-stars i[data-rating="${i}"]`).addClass("active");
    }
  });

  // Feedback Form Submission
  $("#feedbackForm").on("submit", function (e) {
    e.preventDefault();

    const name = $("#username").val().trim();
    const email = $("#useremail").val().trim();

    // ✅ Name Validation (only alphabets)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      alert("Please enter a valid name (only alphabets allowed).");
      return;
    }

    // ✅ Email Validation
    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|edu|gov|pk|info)$/i;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email (e.g., example@gmail.com).");
      return;
    }

    // ✅ Allowed Domains (only these will pass)
    const allowedDomains = [
      "gmail.com",
      "yahoo.com",
      "outlook.com",
      "hotmail.com",
      "live.com",
    ];
    const emailDomain = email.split("@")[1].toLowerCase();

    if (!allowedDomains.includes(emailDomain)) {
      alert("Please use a valid email provider (e.g., gmail.com, yahoo.com).");
      return;
    }

    // ✅ Rating Validation (at least one star must be selected)
    const rating = $(".rating-stars i.active").length;
    if (rating === 0) {
      alert("Please rate your experience before submitting.");
      return;
    }

    // Submit button handling
    const form = $(this);
    const submitBtn = form.find('button[type="submit"]');
    const originalText = submitBtn.html();

    // Show loading state
    submitBtn.html('<i class="fas fa-spinner fa-spin me-2"></i>Submitting...');
    submitBtn.prop("disabled", true);

    // Simulate form submission
    setTimeout(function () {
      // Show success message
      submitBtn.html('<i class="fas fa-check me-2"></i>Thank You!');
      submitBtn.removeClass("btn-primary").addClass("btn-success");

      // Reset form
      form[0].reset();
      $(".rating-stars i").removeClass("active");

      // Reset button after 3 seconds
      setTimeout(function () {
        submitBtn.html(originalText);
        submitBtn.removeClass("btn-success").addClass("btn-primary");
        submitBtn.prop("disabled", false);
      }, 3000);
    }, 2000);
  });

  // Contact Form Submission
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    const name = $("#contactName").val().trim();
    const email = $("#contactEmail").val().trim();
    const service = $("#contactService").val();
    const message = $("#contactMessage").val().trim();

    // Name Validation (only alphabets and spaces)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      alert(
        "Please enter a valid name (only alphabets and spaces are allowed)."
      );
      return;
    }

    // Email Validation
    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com)$/i;
    if (!emailRegex.test(email)) {
      alert(
        "Please enter a valid email address (only Gmail allowed)."
      );
      return;
    }

    // Service Validation
    if (service === "") {
      alert("Please select a service.");
      return;
    }

    // Message Validation
    if (message === "") {
      alert("Please tell us about your project.");
      return;
    }

    // If all validation passes
    const form = $(this);
    const submitBtn = form.find('button[type="submit"]');
    const originalText = submitBtn.html();

    // Show loading state
    submitBtn.html('<i class="fas fa-spinner fa-spin me-2"></i>Sending...');
    submitBtn.prop("disabled", true);

    // Simulate form submission
    setTimeout(function () {
      submitBtn.html('<i class="fas fa-check me-2"></i>Message Sent!');
      submitBtn.removeClass("btn-primary").addClass("btn-success");
      form[0].reset();
      setTimeout(function () {
        submitBtn.html(originalText);
        submitBtn.removeClass("btn-success").addClass("btn-primary");
        submitBtn.prop("disabled", false);
      }, 3000);
    }, 2000);
  });

  // Geolocation Functionality
  $("#getLocationBtn").on("click", function () {
    const btn = $(this);
    const originalText = btn.html();

    btn.html('<i class="fas fa-spinner fa-spin me-2"></i>Getting Location...');
    btn.prop("disabled", true);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (position) {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          $("#locationText").html(`
                        <strong>Your Location:</strong><br>
                        Latitude: ${lat.toFixed(6)}<br>
                        Longitude: ${lon.toFixed(6)}
                    `);

          btn.html('<i class="fas fa-check me-2"></i>Location Found!');
          btn.removeClass("btn-outline-light").addClass("btn-success");

          setTimeout(function () {
            btn.html(originalText);
            btn.removeClass("btn-success").addClass("btn-outline-light");
            btn.prop("disabled", false);
          }, 3000);
        },
        function (error) {
          btn.html('<i class="fas fa-times me-2"></i>Location Error');
          btn.removeClass("btn-outline-light").addClass("btn-danger");

          setTimeout(function () {
            btn.html(originalText);
            btn.removeClass("btn-danger").addClass("btn-outline-light");
            btn.prop("disabled", false);
          }, 3000);
        }
      );
    } else {
      btn.html('<i class="fas fa-times me-2"></i>Not Supported');
      btn.removeClass("btn-outline-light").addClass("btn-danger");

      setTimeout(function () {
        btn.html(originalText);
        btn.removeClass("btn-danger").addClass("btn-outline-light");
        btn.prop("disabled", false);
      }, 3000);
    }
  });

  // Navbar background change on scroll
  $(window).on("scroll", function () {
    const navbar = $(".navbar");
    if ($(this).scrollTop() > 50) {
      navbar.addClass("scrolled");
    } else {
      navbar.removeClass("scrolled");
    }
  });

  // Add entrance animations for elements
  function animateOnScroll() {
    $(".design-card, .product-card, .designer-card, .sitemap-card").each(
      function () {
        const elementTop = $(this).offset().top;
        const elementBottom = elementTop + $(this).outerHeight();
        const viewportTop = $(window).scrollTop();
        const viewportBottom = viewportTop + $(window).height();

        if (elementBottom > viewportTop && elementTop < viewportBottom) {
          $(this).addClass("animate-in");
        }
      }
    );
  }

  $(window).on("scroll", animateOnScroll);
  animateOnScroll(); // Run on page load

  // Add pulse effect to important buttons
  $(".pulse-btn").on("click", function () {
    const $this = $(this);
    $this.addClass("pulse-active");

    setTimeout(function () {
      $this.removeClass("pulse-active");
    }, 600);
  });

  // Social link hover effects
  $(".social-link").on("mouseenter", function () {
    $(this).addClass("bounce");
    setTimeout(() => {
      $(this).removeClass("bounce");
    }, 300);
  });

  // Add custom easing for jQuery animations
  $.easing.easeInOutQuart = function (x, t, b, c, d) {
    if ((t /= d / 2) < 1) return (c / 2) * t * t * t * t + b;
    return (-c / 2) * ((t -= 2) * t * t * t - 2) + b;
  };

  // Performance optimization: Debounce scroll events
  function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
      const context = this;
      const args = arguments;
      const later = function () {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  }

  // Apply debouncing to scroll events
  $(window).on(
    "scroll",
    debounce(function () {
      checkStatsVisibility();
      animateOnScroll();
    }, 10)
  );

  console.log(
    "🏠 HomeStyler loaded successfully with all interactive features!"
  );
});

// Global function for smooth scrolling
function scrollToSection(sectionId) {
  const target = $(`#${sectionId}`);
  if (target.length) {
    $("html, body").animate(
      {
        scrollTop: target.offset().top - 70,
      },
      800
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    let isLoggedIn = false; // Track login status

    // Form Validation
    const forms = document.querySelectorAll(
      "#loginForm, #signupForm, #forgotPasswordForm"
    );
    forms.forEach((form) => {
      form.addEventListener("submit", (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add("was-validated");
      });
    });

    // Password Toggle
    document.querySelectorAll(".password-toggle").forEach((btn) => {
      btn.addEventListener("click", function () {
        const input = document.getElementById(this.dataset.target);
        const icon = this.querySelector("i");
        if (input.type === "password") {
          input.type = "text";
          icon.classList.replace("bi-eye", "bi-eye-slash");
        } else {
          input.type = "password";
          icon.classList.replace("bi-eye-slash", "bi-eye");
        }
      });
    });

    // Helpers
    const showButtonLoading = (btn, text = "Processing...") => {
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span> ${text}`;
    };
    const resetButton = (btn, text) => {
      btn.disabled = false;
      btn.innerHTML = text;
    };
    const getModal = (el) =>
      bootstrap.Modal.getInstance(el) || new bootstrap.Modal(el);

    // Login
    document
      .getElementById("loginForm")
      .addEventListener("submit", function (e) {
        if (!this.checkValidity()) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        e.preventDefault();
        const btn = this.querySelector("button[type='submit']");
        showButtonLoading(btn, "Logging in...");
        setTimeout(() => {
          resetButton(btn, "Login");
          getModal(document.getElementById("authModal")).hide();
          new bootstrap.Toast(document.getElementById("loginToast")).show();
          isLoggedIn = true;
        }, 2000);
      });

    // Signup
    document
      .getElementById("signupForm")
      .addEventListener("submit", function (e) {
        if (!this.checkValidity()) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        e.preventDefault();
        const btn = this.querySelector("button[type='submit']");
        showButtonLoading(btn, "Signing up...");
        setTimeout(() => {
          resetButton(btn, "Signup");
          getModal(document.getElementById("authModal")).hide();
          new bootstrap.Toast(document.getElementById("signupToast")).show();
          isLoggedIn = true;
        }, 2000);
      });

    // Forgot Password
    document
      .getElementById("forgotPasswordForm")
      .addEventListener("submit", function (e) {
        if (!this.checkValidity()) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        e.preventDefault();
        const btn = document.getElementById("resetBtn");
        showButtonLoading(btn, "Sending...");
        setTimeout(() => {
          getModal(document.getElementById("forgotPasswordModal")).hide();
          resetButton(btn, "Send Reset Link");
          new bootstrap.Toast(document.getElementById("resetToast")).show();
        }, 2000);
      });

    // Place Order Restriction
    document
      .getElementById("placeOrderBtn")
      .addEventListener("click", function () {
        if (!isLoggedIn) {
          // Not logged in → force login/signup
          getModal(document.getElementById("authModal")).show();
        } else {
          alert("✅ Order placed successfully!");
        }
      });
  });
}
