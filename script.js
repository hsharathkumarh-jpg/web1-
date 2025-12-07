// ============================================
// MODERN PORTFOLIO JAVASCRIPT
// ============================================

// jQuery is included via CDN

$(document).ready(function () {

    // ============================================
    // NAVIGATION INTERACTIVITY
    // ============================================

    // Update active nav link on click
    $(".nav-link").click(function () {
        $(".nav-link").removeClass("active");
        $(this).addClass("active");
    });

    // Smooth hover effect on nav links
    $(".nav-link").hover(
        function () {
            $(this).css("color", "#6c5ce7");
        },
        function () {
            if (!$(this).hasClass("active")) {
                $(this).css("color", "#2d3436");
            }
        }
    );

    // ============================================
    // SMOOTH SCROLLING
    // ============================================

    $('a[href^="#"]').on('click', function (e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 60
            }, 1000);
        }
    });

    // ============================================
    // FORM VALIDATION & SUBMISSION
    // ============================================

    $("#contactForm").on("submit", function (e) {
        e.preventDefault();

        var name = $("#name").val().trim();
        var email = $("#email").val().trim();
        var subject = $("#subject").val().trim();
        var message = $("#message").val().trim();
        var formMessage = $("#formMessage");

        // Validation
        if (!name || !email || !subject || !message) {
            showMessage("Please fill in all required fields.", "error");
            return;
        }

        // Email validation
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage("Please enter a valid email address.", "error");
            return;
        }

        // Success message (in real application, this would send to a server)
        showMessage("Thank you! Your message has been sent successfully. I'll get back to you soon.", "success");

        // Reset form
        $("#contactForm")[0].reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.removeClass("success error").empty();
        }, 5000);
    });

    // Helper function to show form messages
    function showMessage(msg, type) {
        var formMessage = $("#formMessage");
        formMessage.removeClass("success error");
        formMessage.addClass(type);
        formMessage.text(msg);
    }

    // ============================================
    // SKILL TAG ANIMATIONS
    // ============================================

    $(".skill-tag, .skill-badge").hover(
        function () {
            $(this).css({
                "transform": "translateY(-3px)",
                "box-shadow": "0 4px 12px rgba(108, 92, 231, 0.3)"
            });
        },
        function () {
            $(this).css({
                "transform": "translateY(0)",
                "box-shadow": "none"
            });
        }
    );

    // ============================================
    // CARD HOVER EFFECTS
    // ============================================

    $(".info-card, .education-item, .hobby-item, .contact-card").hover(
        function () {
            $(this).stop().animate({
                "transform": "translateY(-5px)"
            }, 300);
        },
        function () {
            $(this).stop().animate({
                "transform": "translateY(0)"
            }, 300);
        }
    );

    // ============================================
    // PROFILE IMAGE ANIMATION
    // ============================================

    $(".profile, .bio-img").hover(
        function () {
            $(this).stop().animate({
                "transform": "scale(1.05) translateY(-10px)"
            }, 300);
        },
        function () {
            $(this).stop().animate({
                "transform": "scale(1) translateY(0)"
            }, 300);
        }
    );

    // ============================================
    // LAZY LOAD IMAGES
    // ============================================

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        $('img[data-src]').each(function () {
            imageObserver.observe(this);
        });
    }

    // ============================================
    // FAQ TOGGLE (if needed)
    // ============================================

    $(".faq-question").click(function () {
        $(this).parent().toggleClass("active");
        $(this).next(".faq-answer").slideToggle();
    });

    // ============================================
    // SET CURRENT DATE IN BIODATA
    // ============================================

    var today = new Date();
    var dateStr = today.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    $("#current-date").text(dateStr);

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================

    $(window).on('scroll', function () {
        var scrollTop = $(this).scrollTop();

        // Parallax effect on hero
        if (scrollTop < 600) {
            $(".hero-content").css("opacity", 1 - scrollTop / 600);
        }
    });

    // ============================================
    // ANIMATION ON PAGE LOAD
    // ============================================

    // Fade in cards on load
    $(".card").each(function (index) {
        $(this).css({
            "opacity": 0,
            "transform": "translateY(20px)"
        }).delay(index * 100).animate({
            "opacity": 1
        }, 800, function () {
            $(this).css("transform", "translateY(0)");
        });
    });

    // ============================================
    // BUTTON INTERACTIONS
    // ============================================

    $(".btn").hover(
        function () {
            $(this).css({
                "transform": "translateY(-3px)"
            });
        },
        function () {
            $(this).css({
                "transform": "translateY(0)"
            });
        }
    );

    // ============================================
    // SOCIAL CARD ANIMATIONS
    // ============================================

    $(".social-card").hover(
        function () {
            $(this).stop().animate({
                "transform": "translateY(-10px)"
            }, 300);
        },
        function () {
            $(this).stop().animate({
                "transform": "translateY(0)"
            }, 300);
        }
    );

});
