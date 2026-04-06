document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Logic for Background Transitions
    const bgField = document.getElementById('lush-field');
    const bgGradient = document.getElementById('sol-gradient');
    const offWhiteBg = document.getElementById('off-white-bg');
    
    // 2. Active Nav Link Updates
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    // 3. Hover Image Preview Logic
    const projectItems = document.querySelectorAll('.project-item');
    const projectPreview = document.createElement('div');
    projectPreview.id = 'project-preview';
    document.body.appendChild(projectPreview);

    projectItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const imgPath = item.getAttribute('data-image');
            projectPreview.style.backgroundImage = `url(${imgPath})`;
            projectPreview.classList.add('active');
            item.querySelector('.icon-plus').style.transform = 'rotate(45deg)';
        });
        item.addEventListener('mouseleave', () => {
            projectPreview.classList.remove('active');
            item.querySelector('.icon-plus').style.transform = 'rotate(0deg)';
        });
    });

    // 4. Sticker Logic (Hidden)
    const stickerLayer = document.getElementById('sticker-layer');
    const stickers = [];

    // Inject Stickers
    stickers.forEach((s, idx) => {
        const el = document.createElement('div');
        el.className = s.class;
        el.style.left = s.x;
        el.style.top = s.y;
        el.style.transform = `rotate(${s.r}) translateY(20px)`;
        el.style.transitionDelay = s.delay;
        el.dataset.trigger = s.trigger;
        
        const img = document.createElement('img');
        img.src = s.src;
        el.appendChild(img);
        
        stickerLayer.appendChild(el);
    });

    const stickerElements = document.querySelectorAll('.sticker');

    // Scroll Handler
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.body.scrollHeight;
        
        // Background Transition (Fade out field, scale up sun, fade in off-white)
        // Transition starts when scrolling pasta "Hey" (around 50vh usually, let's map it smoothly)
        let scrollFraction = scrollY / (windowHeight * 0.8);
        if (scrollFraction > 1) scrollFraction = 1;

        // Fade out lush field
        bgField.style.opacity = 1 - scrollFraction;
        
        // Expand the sun and move it up slowly
        const sunScale = 1 + (scrollFraction * 2);
        bgGradient.style.transform = `scale(${sunScale}) translateY(-${scrollFraction * 10}vw)`;
        bgGradient.style.opacity = 0.9 - (scrollFraction * 0.9); // fade sun out entirely by max scroll

        // bring in off-white background
        offWhiteBg.style.opacity = scrollFraction;

        // Active State in Nav & Trigger Stickers
        let currentSection = 'hey';
        sections.forEach(sec => {
            const secTop = sec.offsetTop;
            const secHeight = sec.clientHeight;
            if (scrollY >= secTop - (windowHeight / 2)) {
                currentSection = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

        // Show/Hide stickers based on section
        stickerElements.forEach(st => {
            if (st.dataset.trigger === currentSection || (currentSection === 'hey' && st.dataset.trigger === 'hey')) {
                st.classList.add('show');
                st.style.transform = st.style.transform.replace('translateY(20px)', 'translateY(0)');
            } else {
                st.classList.remove('show');
                st.style.transform = st.style.transform.replace('translateY(0)', 'translateY(20px)');
            }
        });
    });

    // Trigger initial scroll calculation
    window.dispatchEvent(new Event('scroll'));

    // Custom Cursor Logic
    const cursor = document.getElementById('custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Make cursor expand heavily on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-item, .cv-btn, .marquee-container');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        el.addEventListener('click', () => cursor.classList.remove('hover'));
    });

    // --- New Interactivity Logic ---

    // 1. Magnetic Physics
    const magnetics = document.querySelectorAll('.magnetic');
    magnetics.forEach(mag => {
        mag.addEventListener('mousemove', (e) => {
            const rect = mag.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            mag.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        mag.addEventListener('mouseleave', () => {
            mag.style.transform = `translate(0px, 0px)`;
        });
    });

    // 2. Local Time Clock (IST)
    const timeSpan = document.getElementById('local-time');
    setInterval(() => {
        const timeIST = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute:'2-digit' });
        if(timeSpan) timeSpan.innerHTML = `<span style="opacity: 0.4; font-weight: 500;">[ IST ]</span> ${timeIST}`;
    }, 1000);

    // 3. Violent Dark Mode
    const darkToggle = document.getElementById('dark-mode-toggle');
    if(localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }
    darkToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });

    // 4. Mock Terminal Typewriter
    const terminalText = document.getElementById('terminal-text');
    const commands = [
        "> boot root@rajverdhan...",
        "[OK] Identity verified",
        "> fetching core_skills.json",
        "[OK] C++, Python, AI_Models, React loaded",
        "> initializing neuro-link...",
        "STATUS: Standing by for new challenges."
    ];
    let cmdIdx = 0;
    
    function typeLine(text, cb) {
        let span = document.createElement('div');
        terminalText.appendChild(span);
        let i = 0;
        let interval = setInterval(() => {
            span.innerText += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                cb();
            }
        }, 50); // Typing speed
    }

    function typeCommands() {
        if(cmdIdx < commands.length) {
            typeLine(commands[cmdIdx], () => {
                cmdIdx++;
                setTimeout(typeCommands, 600); // Wait before next line
            });
        } else {
            let cursorSpan = document.createElement('span');
            cursorSpan.className = 'cursor-blink';
            cursorSpan.innerText = '█';
            terminalText.appendChild(cursorSpan);
        }
    }
    
    // Trigger typewriter when user scrolls near it
    let terminalStarted = false;
    window.addEventListener('scroll', () => {
        const termTop = document.getElementById('mock-terminal')?.getBoundingClientRect().top;
        if(termTop && termTop < window.innerHeight * 0.9 && !terminalStarted){
            terminalStarted = true;
            typeCommands();
        }
    });

    // --- Chat Section Interactivity ---

    // 1. 3D Parallax Typography
    const parallaxHeader = document.getElementById('parallax-header');
    if (parallaxHeader) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            parallaxHeader.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
    }

    // 2. Hacker Scrambler & Click-to-Copy
    const connectBtn = document.getElementById('connect-btn');
    if (connectBtn) {
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!<>-_\\/[]{}—=+*^?#_";
        let interval = null;

        // Hover Scramble
        connectBtn.addEventListener('mouseenter', event => {
            let iteration = 0;
            const targetText = connectBtn.dataset.email;
            
            clearInterval(interval);
            
            interval = setInterval(() => {
                event.target.innerText = targetText
                    .split("")
                    .map((letter, index) => {
                        if(index < iteration) {
                            return targetText[index];
                        }
                        return letters[Math.floor(Math.random() * 45)];
                    })
                    .join("");
                
                if(iteration >= targetText.length){ 
                    clearInterval(interval);
                }
                
                iteration += 1 / 3;
            }, 30);
        });

        // Reset on leave
        connectBtn.addEventListener('mouseleave', event => {
            clearInterval(interval);
            if (!connectBtn.classList.contains('copied')) {
                connectBtn.innerText = "CONNECT";
            }
        });

        // Click to Copy
        connectBtn.addEventListener('click', () => {
            const emailToCopy = connectBtn.dataset.email;
            navigator.clipboard.writeText(emailToCopy).then(() => {
                clearInterval(interval);
                connectBtn.innerText = "[ COPIED TO CLIPBOARD ]";
                connectBtn.classList.add('copied');
                
                // Reset after 3 seconds
                setTimeout(() => {
                    connectBtn.classList.remove('copied');
                    connectBtn.innerText = "CONNECT";
                }, 3000);
            });
        });
    }

});
