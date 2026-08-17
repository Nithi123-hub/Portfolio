'use strict';

document.addEventListener('DOMContentLoaded', () => {
    // Global device and accessibility checks
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    // ====== LOADING SCREEN ======
    const loadingScreen = document.getElementById('loading-screen');
    const loadingStages = document.querySelectorAll('.loading-stage[data-stage]');
    const progressFill = document.querySelector('.loading-progress-fill');

    if (loadingScreen && loadingStages.length > 0 && progressFill) {
        document.body.style.overflow = 'hidden'; // Prevent scrolling during load
        let currentStageIndex = 0;

        const animateLoading = () => {
            if (currentStageIndex < loadingStages.length) {
                const stage = loadingStages[currentStageIndex];
                stage.classList.add('active');
                
                setTimeout(() => {
                    stage.classList.add('done');
                    currentStageIndex++;
                    
                    // Update progress bar width
                    const progressPercentage = (currentStageIndex / loadingStages.length) * 100;
                    progressFill.style.width = `${progressPercentage}%`;
                    
                    setTimeout(animateLoading, 400); // Wait before next stage
                }, 400); // Stage active duration
            } else {
                // All stages complete
                setTimeout(() => {
                    loadingScreen.classList.add('fade-out');
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                        document.body.style.overflow = ''; // Restore scrolling
                    }, 500); // Wait for fade-out transition
                }, 400);
            }
        };

        if (prefersReducedMotion) {
            loadingScreen.style.display = 'none';
            document.body.style.overflow = '';
        } else {
            animateLoading();
        }
    }

    // ====== NAVIGATION ======
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const sections = document.querySelectorAll('section[id]');

    // Scroll detection for navbar
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init state

    // Scroll spy for active section
    const navObserverOptions = { threshold: 0.4 };
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => {
        navObserver.observe(section);
    });

    // Smooth scroll and mobile menu close on link click
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                }
            }
            closeMobileMenu();
        });
    });

    // Hamburger toggle
    const toggleMobileMenu = () => {
        const isActive = hamburger.classList.contains('active');
        if (isActive) {
            closeMobileMenu();
        } else {
            hamburger.classList.add('active');
            mobileMenu?.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeMobileMenu = () => {
        hamburger?.classList.remove('active');
        mobileMenu?.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu on clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu?.classList.contains('active') && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // ====== HERO ROLE ROTATION ======
    const roleTextElement = document.getElementById('role-text');
    const roles = [
        'Cybersecurity Enthusiast', 
        'Linux System Administrator', 
        'AI/ML Enthusiast', 
        'Software Developer', 
        'Web Developer'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typeRole = () => {
        if (!roleTextElement) return;

        const currentRole = roles[roleIndex];

        if (isDeleting) {
            roleTextElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            roleTextElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typingSpeed = isDeleting ? 50 : 80;

        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000; // Pause after typing complete
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 300; // Pause before next role
        }

        setTimeout(typeRole, typingSpeed);
    };

    if (roleTextElement) {
        if (prefersReducedMotion) {
            roleTextElement.textContent = roles[0];
            setInterval(() => {
                roleIndex = (roleIndex + 1) % roles.length;
                roleTextElement.textContent = roles[roleIndex];
            }, 3000);
        } else {
            typeRole();
        }
    }

    // ====== SKILL CATEGORIES ======
    const skillHeaders = document.querySelectorAll('.skill-header');
    
    skillHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const parentCategory = header.closest('.skill-category');
            const isExpanded = parentCategory.classList.contains('expanded');

            // Close all other categories (Accordion behavior)
            document.querySelectorAll('.skill-category').forEach(cat => {
                cat.classList.remove('expanded');
            });

            // Toggle current category
            if (!isExpanded) {
                parentCategory.classList.add('expanded');
            }
        });
    });

    // ====== CERTIFICATION FILTER ======
    const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
    const certCards = document.querySelectorAll('.cert-card[data-category]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state on buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Filter cards
            certCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ====== PROJECT MODAL ======
    const projectModal = document.getElementById('project-modal');
    const modalCloseBtns = document.querySelectorAll('.modal-close');
    const projectBtns = document.querySelectorAll('.project-btn');

    const openModal = () => {
        if (projectModal) {
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Trap focus inside modal
            const focusableElements = projectModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (focusableElements.length) focusableElements[0].focus();
        }
    };

    const closeModal = () => {
        if (projectModal) {
            projectModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    projectBtns.forEach(btn => btn.addEventListener('click', openModal));
    modalCloseBtns.forEach(btn => btn.addEventListener('click', closeModal));

    // Close modal on overlay click
    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeModal();
            }
        });
    }

    // ====== CONTACT FORM ======
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = contactForm.querySelector('input[type="email"]');
            const messageInput = contactForm.querySelector('textarea');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            let isValid = true;
            let errorMessage = '';

            // Basic Validation
            if (!emailInput || !emailInput.value.match(emailRegex)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            } else if (!messageInput || messageInput.value.trim().length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters long.';
            }

            if (isValid) {
                formStatus.textContent = "Thank you for your message! I'll get back to you soon.";
                formStatus.className = 'success';
                contactForm.reset();
            } else {
                formStatus.textContent = errorMessage;
                formStatus.className = 'error';
            }

            // Auto-hide status message
            setTimeout(() => {
                formStatus.textContent = '';
                formStatus.className = '';
            }, 5000);
        });
    }

    // ====== TERMINAL ======
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalBody = document.querySelector('.terminal-body');

    const terminalResponses = {
        help: "Available commands:\n  about     — Learn about me\n  skills    — View my technical skills\n  experience — View my experience\n  projects  — View my projects\n  certifications — View my certifications\n  contact   — Get my contact information\n  education — View my education\n  achievements — View my achievements\n  clear     — Clear the terminal",
        about: "NITHEESHWARAN B\n━━━━━━━━━━━━━━━━\nComputer Science & Engineering undergraduate\nspecializing in Cyber Security.\n\nFocused on: Cybersecurity, Linux, AI/ML, and\nSoftware Development.\n\nCurrently: B.E. CSE — Cyber Security @ Sri Sairam\nInstitute of Technology (CGPA: 8.21/10)",
        skills: "TECHNICAL SKILLS\n━━━━━━━━━━━━━━━━\n→ Python, Java (Basic), Bash\n→ VAPT, Web App Security, OWASP Top 10\n→ RHEL, Linux Administration\n→ AI/ML, Data Analysis\n→ React.js, HTML, CSS, JavaScript\n→ SQL, MySQL\n→ Git, GitHub\n→ Burp Suite, Nmap, Metasploit",
        experience: "EXPERIENCE\n━━━━━━━━━━━━━━━━\n[1] VAPT / Application Security Intern\n    HebeSec Technologies Pvt. Ltd.\n    June 2025 – July 2025\n\n[2] Linux / RHCSA Training\n    Vectra Technosoft Pvt. Ltd.\n    March 2026",
        projects: "PROJECTS\n━━━━━━━━━━━━━━━━\n[1] CyberQuest\n    Gamified Cybersecurity Learning Platform\n    Tech: React.js, AI Chatbot, Gamification\n    AI tutoring + quizzes + puzzles + challenges",
        certifications: "CERTIFICATIONS\n━━━━━━━━━━━━━━━━\n→ CCNA: Enterprise Networking — Cisco\n→ Foundations of Cryptography — NPTEL\n→ Python Essentials 1 & 2 — Cisco\n→ Databases & SQL — IBM/Coursera\n→ Cloud Computing — NPTEL\n→ Fundamentals of Quantum Algorithms — IBM\n→ + 6 more certifications",
        education: "EDUCATION\n━━━━━━━━━━━━━━━━\nB.E. Computer Science & Engineering — Cyber Security\nSri Sairam Institute of Technology\nChennai, India | 2023 – 2027\nCGPA: 8.21 / 10\n\nRHCSA — Red Hat Certified System Administrator",
        achievements: "ACHIEVEMENTS\n━━━━━━━━━━━━━━━━\n🏆 3rd Prize — Ideaverse'26 Hackathon (IIIT Sri City)\n💰 Cash Prize — B2G Hackathon (Sairam Institutions)\n🚩 2nd Prize — CTF Competition (Loyola ICAM & IEEE)",
        contact: "CONTACT\n━━━━━━━━━━━━━━━━\n✉  bnitheesh772@gmail.com\n📱 +91 7601014146\n📍 Chennai, India\n🔗 LinkedIn & GitHub — See contact section"
    };

    if (terminalBody && terminalInput) {
        // Focus input when clicking anywhere in terminal body
        terminalBody.addEventListener('click', () => {
            terminalInput.focus();
        });

        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const command = terminalInput.value.trim().toLowerCase();
                
                if (command === '') return;

                if (command === 'clear') {
                    terminalOutput.innerHTML = '';
                    terminalInput.value = '';
                    return;
                }

                // Append command to output
                const cmdBlock = document.createElement('div');
                cmdBlock.innerHTML = `
                    <div style="margin-top: 10px;">
                        <span class="terminal-prompt-text">nitheeshwaran@portfolio:~$</span>
                        <span class="terminal-cmd">${escapeHTML(command)}</span>
                    </div>
                `;
                terminalOutput.appendChild(cmdBlock);

                // Process command response
                let responseText = terminalResponses[command] || `Command not found: '${escapeHTML(command)}'. Type 'help' for available commands.`;
                
                const responseBlock = document.createElement('div');
                responseBlock.className = 'terminal-response';
                responseBlock.style.whiteSpace = 'pre-wrap';
                responseBlock.textContent = responseText;
                
                terminalOutput.appendChild(responseBlock);

                // Clear input and auto-scroll
                terminalInput.value = '';
                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        });
    }

    // Helper to escape HTML to prevent XSS in terminal
    const escapeHTML = (str) => {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    };

    // ====== SCROLL REVEAL ======
    const revealElements = document.querySelectorAll('.reveal');
    
    if (prefersReducedMotion) {
        revealElements.forEach(el => el.classList.add('active'));
    } else {
        const revealOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ====== CUSTOM CURSOR ======
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (!isTouchDevice && !prefersReducedMotion && cursorDot && cursorRing) {
        document.addEventListener('mousemove', (e) => {
            // Using transform for performant smooth movement
            cursorDot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            cursorRing.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        });

        // Hover effect for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, textarea, .project-card, .skill-header, .cert-card, .value-card, .service-card');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });

        // Hide cursor when mouse leaves window
        document.addEventListener('mouseleave', () => {
            cursorDot.style.opacity = '0';
            cursorRing.style.opacity = '0';
        });
        document.addEventListener('mouseenter', () => {
            cursorDot.style.opacity = '1';
            cursorRing.style.opacity = '1';
        });
    } else if (cursorDot && cursorRing) {
        // Hide cursor elements on touch/reduced-motion devices
        cursorDot.style.display = 'none';
        cursorRing.style.display = 'none';
    }

    // ====== COPY TO CLIPBOARD ======
    const copyElements = document.querySelectorAll('[data-copy]');
    const copyToast = document.getElementById('copy-toast');

    copyElements.forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const textToCopy = el.getAttribute('data-copy');
            
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast();
                });
            } else {
                // Fallback approach
                const textarea = document.createElement('textarea');
                textarea.value = textToCopy;
                textarea.style.position = 'fixed';
                document.body.appendChild(textarea);
                textarea.select();
                try {
                    document.execCommand('copy');
                    showToast();
                } catch (err) {
                    console.error('Failed to copy', err);
                }
                document.body.removeChild(textarea);
            }
        });
    });

    let toastTimeout;
    const showToast = () => {
        if (!copyToast) return;
        copyToast.classList.add('show');
        
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            copyToast.classList.remove('show');
        }, 2000);
    };

    // ====== SCROLL TO TOP ======
    const scrollTopBtn = document.querySelector('.scroll-top-btn');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });
    }

    // ====== KEYBOARD NAVIGATION ======
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
            closeModal();
        }
    });

    // ====== INITIALIZATION ======
    // Any remaining setup functions can be called here
});
