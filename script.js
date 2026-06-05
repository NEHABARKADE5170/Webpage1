// Wait for jQuery to load and DOM to be ready
$(document).ready(function() {
    console.log("✓ jQuery is loaded!");
    console.log("✓ Document is ready!");

    // ===== GLOBAL SELECTORS & CONFIG =====
    const $contactForm = $("#contactForm");
    
    const validationRules = {
        name: { required: true, minLength: 3 },
        email: { required: true, email: true },
        phone: { required: true, phone: true },
        password: { required: true, minLength: 6 },
        subject: { required: true },
        message: { required: true, minLength: 10 }
    };

    // ===== 1. HERO BUTTON "GET STARTED" SMOOTH SCROLL =====
    // Targets the native anchor link or acts as a direct click proxy to the contact section
    $(".hero .btn").on("click", function(e) {
        e.preventDefault();
        const $target = $("#contact");
        if ($target.length) {
            $("html, body").animate({
                scrollTop: $target.offset().top - 60
            }, 800);
        }
    });
    console.log("✓ Get Started redirect handler loaded!");

    // ===== 2. MOBILE MENU TOGGLE =====
    $("#menuBtn").on("click", function() {
        $("#mobileNav").toggleClass("active");
    });

    $("#mobileNav a").on("click", function() {
        $("#mobileNav").removeClass("active");
    });
    console.log("✓ Mobile navigation handlers loaded!");

    // ===== 3. TESTIMONIALS CAROUSEL LITE =====
    let currentSlide = 0;
    const $slides = $(".testimonial-slide");
    const $dots = $(".dot");

    function showSlide(index) {
        if (index >= $slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = $slides.length - 1;
        else currentSlide = index;

        $slides.removeClass("active").eq(currentSlide).addClass("active");
        $dots.removeClass("active").eq(currentSlide).addClass("active");
    }

    $("#nextBtn").on("click", function() { showSlide(currentSlide + 1); });
    $("#prevBtn").on("click", function() { showSlide(currentSlide - 1); });
    $dots.on("click", function() { showSlide($(this).data("slide")); });

    // ===== 4. PASSWORD SHOW/HIDE TOGGLE =====
    $("#passwordToggle").on("click", function() {
        const $passInput = $("#password");
        const type = $passInput.attr("type") === "password" ? "text" : "password";
        $passInput.attr("type", type);
        $(this).text(type === "password" ? "👁️" : "🙈");
    });

    // ===== 5. FORM VALIDATION ENGINE =====
    function validateField(name, value) {
        const rules = validationRules[name];
        if (!rules) return "";
        
        value = value ? value.trim() : "";

        if (rules.required && !value) {
            return "This field is required.";
        }
        if (rules.minLength && value.length < rules.minLength) {
            return `Must be at least ${rules.minLength} characters long.`;
        }
        if (rules.email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) return "Please enter a valid email address.";
        }
        if (rules.phone) {
            const phoneRegex = /^[0-9+\s-]{8,15}$/;
            if (!phoneRegex.test(value)) return "Please enter a valid phone number.";
        }
        return "";
    }

    // Real-time validation visual updates
    $contactForm.find("input, textarea").on("input blur", function() {
        const fieldName = $(this).attr("name");
        if (!validationRules[fieldName]) return;

        const errorMsg = validateField(fieldName, $(this).val());
        const $errorElement = $("#" + fieldName + "Error");
        const $formGroup = $(this).closest(".form-group");

        if (errorMsg) {
            $errorElement.text(errorMsg);
            $formGroup.addClass("error").removeClass("success");
        } else {
            $errorElement.text("");
            $formGroup.removeClass("error").addClass("success");
        }
    });

    // Form submission processing
    $contactForm.on("submit", function(e) {
        e.preventDefault();
        console.log("Form submitted, validating...");
        
        let isFormValid = true;

        Object.keys(validationRules).forEach(function(fieldName) {
            const $field = $("#" + fieldName);
            const fieldValue = $field.val();
            const errorMsg = validateField(fieldName, fieldValue);
            const $errorElement = $("#" + fieldName + "Error");
            const $formGroup = $field.closest(".form-group");

            if (errorMsg) {
                $errorElement.text(errorMsg);
                $formGroup.addClass("error").removeClass("success");
                isFormValid = false;
            } else {
                $errorElement.text("");
                $formGroup.removeClass("error").addClass("success");
            }
        });

        if (isFormValid) {
            console.log("Form is valid! Showing loading animation...");
            const $submitBtn = $contactForm.find(".btn-submit");
            
            $submitBtn.addClass("loading").prop("disabled", true);
            
            setTimeout(function() {
                $submitBtn.removeClass("loading").prop("disabled", false);
                
                $("#successMessage").slideDown(500);
                $contactForm[0].reset();
                $(".form-group").removeClass("success error");
                
                setTimeout(function() {
                    $("#successMessage").slideUp(500);
                }, 4000);
            }, 2000);
        }
    });

    // ===== 6. NAV & FOOTER LINKS SMOOTH SCROLL =====
    $(".footer-links a, .nav-desktop a, .nav-mobile a").on("click", function(e) {
        const href = $(this).attr("href");
        if (href && href.startsWith("#")) {
            e.preventDefault();
            const target = $(href);
            if (target.length) {
                $("html, body").animate({
                    scrollTop: target.offset().top - 60
                }, 800);
            }
        }
    });
    console.log("✓ Application smooth scrolling loaded!");

    // ===== 7. DARK/LIGHT MODE TOGGLE =====
    const $themeToggle = $("#themeToggle");
    const $themeIcon = $(".theme-icon");
    const isDarkMode = localStorage.getItem("darkMode") === "enabled";

    if (isDarkMode) {
        $("body").addClass("dark-mode");
        $themeIcon.text("☀️");
    }

    $themeToggle.on("click", function() {
        $("body").toggleClass("dark-mode");
        
        if ($("body").hasClass("dark-mode")) {
            localStorage.setItem("darkMode", "enabled");
            $themeIcon.text("☀️");
            console.log("✓ Dark mode enabled!");
        } else {
            localStorage.setItem("darkMode", "disabled");
            $themeIcon.text("🌙");
            console.log("✓ Light mode enabled!");
        }
    });

    // ===== 8. BACK-TO-TOP BUTTON =====
    const $backToTop = $("#backToTop");

    $(window).on("scroll", function() {
        if ($(this).scrollTop() > 300) {
            $backToTop.addClass("show");
        } else {
            $backToTop.removeClass("show");
        }
    });

    $backToTop.on("click", function() {
        $("html, body").animate({
            scrollTop: 0
        }, 800);
    });

    console.log("✓ Dark/Light mode toggle loaded!");
    console.log("✓ Back-to-top button loaded!");
    console.log("✓ All jQuery features loaded dynamically without errors!");
});