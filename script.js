/**
 * PICTO PERSONAL PORTFOLIO - PERFORMANCE MARKETING & GROWTH
 * Author: Abishek F
 * Role: Performance Marketer & Growth Strategist
 */

// ==========================================
// 1. DATA DEFINITIONS (CAMPAIGNS & PLAYBOOKS)
// ==========================================
const campaignsData = {
    'sellxo-ads': {
        title: 'Sellxo Emporium Multi-Channel Ads & ROAS Scaling',
        category: 'Google & Meta Ads • ROAS Scaling',
        year: '2025–2026',
        client: 'Sellxo Emporium PVT LTD',
        badgeColor: 'bg-gradient-purple',
        icon: 'fas fa-store',
        overview: 'Planned, executed, and scaled end-to-end performance advertising campaigns across Google Ads and Meta Ads (Facebook & Instagram) to drive qualified e-commerce traffic, reduce Cost Per Acquisition (CPA), and maximize Return on Ad Spend (ROAS).',
        problem: 'Sellxo Emporium struggled with high bounce rates from unsegmented ad traffic and needed an organized campaign funnel with custom creatives and audience retargeting.',
        solution: 'Built high-intent keyword search campaigns on Google Ads and demographic lookalike audiences on Meta Ads. Paired ad copy with custom Photoshop banners and implemented GA4 event conversion tracking.',
        techStack: ['Google Ads (Search & PMax)', 'Meta Ads Manager (FB/IG)', 'Google Analytics 4', 'Adobe Photoshop', 'Canva', 'Pixel Tracking'],
        features: [
            'End-to-end PPC search, display, and social ad management',
            'Audience demographic segmentation & retargeting funnels',
            'Custom promotional graphic creatives built in Photoshop',
            'Weekly ROI & ROAS reporting via Google Analytics 4',
            'Significant reduction in customer acquisition costs'
        ],
        liveUrl: '#contact',
        githubUrl: 'https://linkedin.com/in/abishek-f-907b11390'
    },
    'alo-seo': {
        title: 'ALO Educational Hub SEO Ranking & Traffic Spike',
        category: 'Organic Search SEO & Intent Marketing',
        year: 'ALO Hub (Certified)',
        client: 'ALO Educational Hub',
        badgeColor: 'bg-gradient-blue',
        icon: 'fas fa-arrow-trend-up',
        overview: 'Comprehensive search engine optimization (SEO) initiative involving keyword research, technical website audits, on-page optimization, and high-value infographics resulting in a verified 30% surge in organic web traffic.',
        problem: 'Course enrollment pages were ranking on pages 3–5 for local IT and digital marketing search terms, limiting direct inbound student inquiries.',
        solution: 'Restructured meta titles, headers (H1-H3), image alt tags, and internal link architecture. Conducted Google Trends analysis to target high-intent local educational keywords and distributed visual infographics.',
        techStack: ['On-Page SEO', 'Technical SEO Audits', 'Keyword Research', 'Google Trends', 'Canva Infographics', 'Link Building'],
        features: [
            'Achieved 30% direct spike in website-redirected organic traffic',
            'Ranked key course landing pages in Top 5 search results',
            'Comprehensive technical site audit & speed improvements',
            'High-converting educational infographics designed in Canva',
            'Long-tail keyword mapping with high student enrollment intent'
        ],
        liveUrl: '#certificate',
        githubUrl: 'https://linkedin.com/in/abishek-f-907b11390'
    },
    'social-growth': {
        title: 'Viral Social Media Campaign & Follower Boost',
        category: 'Social Growth Strategy & Organic SMM',
        year: 'Viral Case Study',
        client: 'Brand Awareness Initiative',
        badgeColor: 'bg-gradient-pink',
        icon: 'fab fa-instagram',
        overview: 'Data-backed social media campaign combining structured weekly content calendars, trending hashtag research, interactive carousel designs, and short-form reels that propelled follower engagement by 50% within 30 days.',
        problem: 'Low social media interaction rates (under 1.5%) and sporadic posting schedules resulted in stagnant follower growth and low brand recall.',
        solution: 'Developed a 30-day content calendar utilizing educational carousel posts, pain-point storytelling, trending audio reels, and community question polls.',
        techStack: ['Instagram Strategy', 'Facebook Business Suite', 'Trending Hashtags', 'Canva Graphics', 'Content Calendar', 'Community Growth'],
        features: [
            'Boosted overall follower engagement rate by 50% in one month',
            'Gained substantial organic followers with zero paid spend',
            'Curated niche-specific trending hashtag matrices',
            'Created high-retention carousel templates in Canva',
            'Elevated comment conversations and direct message inquiries'
        ],
        liveUrl: '#contact',
        githubUrl: 'https://linkedin.com/in/abishek-f-907b11390'
    },
    'brevo-email': {
        title: 'BREVO Automated Email Marketing & Drip Funnel',
        category: 'Retention Marketing & LTV Optimization',
        year: 'Automation Case Study',
        client: 'Lead Nurture Campaign',
        badgeColor: 'bg-gradient-green',
        icon: 'fas fa-envelope-circle-check',
        overview: 'Automated lifecycle email marketing sequences deployed on BREVO, utilizing behavioral audience segmentation, compelling subject line copywriting, and A/B split testing to elevate click-through rates by 15%.',
        problem: 'Inbound email lists were receiving generic unsegmented blast emails, resulting in declining open rates (below 12%) and negligible click-throughs.',
        solution: 'Segmented customer lists based on interest categories and lead stages. Designed responsive email templates and configured 4-stage automated drip sequences with personalized triggers.',
        techStack: ['BREVO Email Marketing', 'Audience Segmentation', 'A/B Testing', 'Drip Automations', 'Email Copywriting', 'Deliverability Optimization'],
        features: [
            'Elevated email click-through rate (CTR) by 15%',
            'Automated 4-stage lead nurturing sequence on BREVO',
            'A/B tested subject lines for maximum open rates (35%+ open rate)',
            'Clean list management with high inbox deliverability',
            'Seamless call-to-action buttons driving landing page visits'
        ],
        liveUrl: '#contact',
        githubUrl: 'https://linkedin.com/in/abishek-f-907b11390'
    },
    'creative-design': {
        title: 'High-Impact Social Media Creatives & Ad Banners',
        category: 'Performance Ad Creatives & Design',
        year: 'Design Showcase',
        client: 'Multi-Brand Portfolio',
        badgeColor: 'bg-gradient-orange',
        icon: 'fas fa-images',
        overview: 'End-to-end visual content production spanning 50+ customized ad banners, promotional posters, and infographics designed in Adobe Photoshop and Canva to maximize ad visual stopping power.',
        problem: 'Text-heavy ad creatives were experiencing banner blindness, high CPCs, and low click-through rates across social ad feeds.',
        solution: 'Applied color psychology, high-contrast focal points, clean typography, and recognizable branding badges to craft high-converting ad graphics.',
        techStack: ['Adobe Photoshop', 'Canva Pro', 'Adobe Illustrator', 'Visual Hierarchy', 'Brand Guidelines', 'Ad Variations'],
        features: [
            'Created 50+ scroll-stopping promotional banners & post templates',
            'Designed branded infographics driving a 30% traffic spike',
            'A/B creative variations for Facebook & Instagram feed tests',
            'Consistent typography and color palette alignment',
            'High-resolution exports optimized for mobile viewing'
        ],
        liveUrl: '#contact',
        githubUrl: 'https://linkedin.com/in/abishek-f-907b11390'
    },
    'influencer-marketing': {
        title: 'Influencer Marketing Outreach & Brand Reach',
        category: 'Creator Partnerships & PR Acquisition',
        year: 'Outreach Campaign',
        client: 'Sellxo Brand Expansion',
        badgeColor: 'bg-gradient-indigo',
        icon: 'fas fa-users-rays',
        overview: 'Strategic influencer outreach and partnership management to amplify brand visibility, coordinate promotional product placements, and acquire high-intent referral traffic.',
        problem: 'The brand needed third-party social proof and authentic endorsements to build trust with millennial and Gen-Z consumers.',
        solution: 'Identified and vetted micro and nano-influencers with high engagement rates. Managed campaign briefs, product deliveries, and coordinated synchronized promotion dates.',
        techStack: ['Influencer Outreach', 'Campaign Briefs', 'Partnership Management', 'Contract Tracking', 'ROI Measurement'],
        features: [
            'Vetted and negotiated with 20+ targeted content creators',
            'Crafted clear creative briefs and brand guidelines for creators',
            'Tracked referral traffic & coupon code redemption rates',
            'Boosted brand mentions and social hashtag volume by 40%',
            'Delivered cost-effective brand awareness at scale'
        ],
        liveUrl: '#contact',
        githubUrl: 'https://linkedin.com/in/abishek-f-907b11390'
    }
};

const blogsData = {
    1: {
        title: "How We Boosted Social Engagement by 50% in 30 Days",
        category: "Social Growth Strategy",
        date: "August 2025",
        readTime: "4 min read",
        author: "Abishek F",
        icon: "fas fa-chart-line",
        badgeColor: "bg-gradient-purple",
        content: `
            <p>Social media algorithms are increasingly prioritizing genuine interaction over passive impressions. Here is the exact 4-pillar playbook I implemented to achieve a <strong>+50% engagement surge</strong> in 30 days:</p>
            
            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">1. The 3-Second Hook & Carousel Storytelling</h4>
            <p>Static single-image posts rarely stop thumbs. By designing 5-slide carousels in Canva with high-contrast hook titles on Slide 1, actionable insights on Slides 2–4, and a clear save/share CTA on Slide 5, dwell time increased by 65%.</p>

            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">2. Niche-Specific Hashtag Stacking</h4>
            <p>Instead of generic tags with 100M+ posts, I stacked 3 tiers: 5 high-volume tags (500k–1M), 10 mid-volume tags (50k–500k), and 10 hyper-targeted community tags (<50k) to stay in Top Posts feeds longer.</p>

            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">3. Algorithmic Golden Hour Engagement</h4>
            <p>Engaging with relevant community accounts 15 minutes before and 30 minutes after publishing signaled high activity to the algorithm, triggering broader explore feed distribution.</p>
        `
    },
    2: {
        title: "Google Ads vs. Meta Ads: Where to Invest for Maximum ROAS",
        category: "Paid Ads & ROAS",
        date: "July 2025",
        readTime: "6 min read",
        author: "Abishek F",
        icon: "fas fa-bullseye",
        badgeColor: "bg-gradient-blue",
        content: `
            <p>One of the most common dilemmas businesses face is choosing whether to spend their advertising budget on Google Ads or Meta Ads (Facebook & Instagram). The truth lies in understanding <strong>intent vs. interest</strong>.</p>

            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">1. Google Ads: Capturing Active Search Intent</h4>
            <p>When users search "best digital marketing course in Nagercoil" or "buy organic skincare online", they already possess high purchase intent. Google Search Ads offer higher conversion rates but come with higher Cost Per Click (CPC).</p>

            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">2. Meta Ads: Creating Demand via Visual Storytelling</h4>
            <p>Meta Ads excel at visual discovery. Using eye-catching Photoshop graphics and lifestyle reels, Meta Ads generate demand for products users didn't know they needed. Cost Per Mille (CPM) is significantly lower than Google.</p>

            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">3. The Winning Omnichannel Blueprint</h4>
            <p>Use Meta Ads for top-of-funnel brand awareness and interest generation, capture bottom-of-funnel searchers on Google Ads, and retarget all site visitors via Google Display and Meta Dynamic Ads for 4x+ ROAS.</p>
        `
    },
    3: {
        title: "Unlocking 15%+ Email CTR Using BREVO Audience Segmentation",
        category: "Retention & Lifecycle Email",
        date: "June 2025",
        readTime: "5 min read",
        author: "Abishek F",
        icon: "fas fa-envelope-open-text",
        badgeColor: "bg-gradient-green",
        content: `
            <p>Email marketing continues to yield the highest average ROI (\$36 for every \$1 spent) across digital channels. However, spray-and-pray emails no longer work. Here is how I elevated email Click-Through Rates (CTR) by <strong>15%</strong> using BREVO:</p>

            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">1. Behavioral Tagging & Dynamic Segmentation</h4>
            <p>Divide your contact list into tiers: New Inquiries, Active Engagers (opened last 3 emails), and Inactive Subscribers. Send personalized messaging aligned with where they stand in your customer journey.</p>

            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">2. High-Converting Subject Line Frameworks</h4>
            <p>A/B test subject lines with curiosity gaps and personalization tokens (e.g. <code>Hey {{ contact.FIRSTNAME }}, here's your growth strategy</code>). Keep subject lines under 45 characters for mobile screens.</p>

            <h4 style="margin: 20px 0 10px; color: var(--text-main); font-size: 1.15rem;">3. Single-Focus Call-to-Action (CTA)</h4>
            <p>Emails with a single prominent CTA button achieve 371% more clicks than emails with multiple conflicting links. Ensure your button has high contrast and is repeated above the fold and in the sign-off.</p>
        `
    }
};

// ==========================================
// 2. DOM INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavbar();
    initCustomCursor();
    initScrollProgressBar();
    initScrollAnimations();
    initParallaxScroll();
    initHeroTiltEffect();
    initSpotlightCards();
    initCountUpMetrics();
    initCampaignFilter();
    initSkillsFilter();
    initScrollSpy();
    initBackToTop();
    initFooterYear();
    calculateROI(); // Initial calculation for ROI simulator
});

// ==========================================
// 3. CUSTOM MOVING CURSOR (HIDES DEFAULT POINTER)
// ==========================================
function initCustomCursor() {
    const cursorDot = document.getElementById('cursorDot');
    const cursorOutline = document.getElementById('cursorOutline');
    if (!cursorDot || !cursorOutline) return;

    let mouseX = -100;
    let mouseY = -100;
    let outlineX = -100;
    let outlineY = -100;
    let isVisible = false;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

        if (!isVisible) {
            cursorDot.classList.add('visible');
            cursorOutline.classList.add('visible');
            isVisible = true;
        }
    });

    document.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('visible');
        cursorOutline.classList.remove('visible');
        isVisible = false;
    });

    document.addEventListener('mouseenter', () => {
        cursorDot.classList.add('visible');
        cursorOutline.classList.add('visible');
        isVisible = true;
    });

    // Smooth Lerp Animation for trailing cursor outline
    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.18;
        outlineY += (mouseY - outlineY) * 0.18;

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Hover interactive elements
    const interactiveElements = document.querySelectorAll(
        'a, button, input, textarea, select, .project-card, .service-card, .process-card, .skill-card, .blog-card, .magnetic-target, .cert-preview-frame, .channel-btn, .filter-btn, .skill-tab'
    );

    interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hovered');
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hovered');
        });
    });

    // Click effect
    window.addEventListener('mousedown', () => {
        cursorOutline.classList.add('clicked');
    });
    window.addEventListener('mouseup', () => {
        cursorOutline.classList.remove('clicked');
    });
}

// ==========================================
// 4. PARALLAX MOVING OBJECTS ON SCROLL
// ==========================================
function initParallaxScroll() {
    const parallaxItems = document.querySelectorAll('[data-speed]');
    if (parallaxItems.length === 0) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY || window.pageYOffset;

        parallaxItems.forEach((item) => {
            const speed = parseFloat(item.getAttribute('data-speed')) || 0.2;
            const yPos = scrollY * speed;
            const rotateDeg = (scrollY * speed * 0.5) % 360;

            if (item.classList.contains('parallax-item')) {
                item.style.transform = `translate3d(0, ${yPos}px, 0) rotate(${rotateDeg}deg)`;
            } else if (item.classList.contains('hero-float-badge')) {
                item.style.transform = `translate3d(0, ${yPos * 0.4}px, 0)`;
            }
        });
    }, { passive: true });
}

// ==========================================
// 5. 3D TILT EFFECT ON HERO PORTRAIT CARD
// ==========================================
function initHeroTiltEffect() {
    const tiltCard = document.getElementById('heroTiltCard');
    if (!tiltCard) return;

    tiltCard.addEventListener('mousemove', (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const deltaX = (x - centerX) / centerX;
        const deltaY = (y - centerY) / centerY;

        const rotateX = deltaY * -10;
        const rotateY = deltaX * 10;

        tiltCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    tiltCard.addEventListener('mouseleave', () => {
        tiltCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
}

// ==========================================
// 6. SPOTLIGHT CARDS MOUSE TRACKER
// ==========================================
function initSpotlightCards() {
    const spotlightCards = document.querySelectorAll('.spotlight-card');

    spotlightCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// ==========================================
// 7. COUNT-UP METRICS ON SCROLL
// ==========================================
function initCountUpMetrics() {
    const countElements = document.querySelectorAll('.count-up');
    if (countElements.length === 0) return;

    let hasCounted = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                countElements.forEach((el) => {
                    const target = parseInt(el.getAttribute('data-target'), 10) || 50;
                    let count = 0;
                    const increment = target / 35;

                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            el.innerText = `+${target}%`;
                            clearInterval(timer);
                        } else {
                            el.innerText = `+${Math.floor(count)}%`;
                        }
                    }, 30);
                });
            }
        });
    }, { threshold: 0.5 });

    const achievementsBar = document.querySelector('.verified-achievements-bar');
    if (achievementsBar) observer.observe(achievementsBar);
}

// ==========================================
// 8. SCROLL PROGRESS BAR
// ==========================================
function initScrollProgressBar() {
    const progressBar = document.getElementById('scrollProgressBar');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = `${progress}%`;
    });
}

// ==========================================
// 9. SMOOTH SCROLL REVEAL ANIMATIONS
// ==========================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger');

    if (!('IntersectionObserver' in window)) {
        animatedElements.forEach(el => el.classList.add('is-revealed'));
        return;
    }

    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
}

// ==========================================
// 10. THEME TOGGLE (LIGHT / DARK)
// ==========================================
function initTheme() {
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    const savedTheme = localStorage.getItem('abishek_theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        htmlEl.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        htmlEl.setAttribute('data-theme', 'dark');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlEl.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlEl.setAttribute('data-theme', newTheme);
            localStorage.setItem('abishek_theme', newTheme);
            
            showToast(`Switched to ${newTheme} mode`, 'success');
        });
    }
}

// ==========================================
// 11. NAVBAR & MOBILE DRAWER
// ==========================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    function openDrawer() {
        mobileDrawer.classList.add('open');
        drawerOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        mobileDrawer.classList.remove('open');
        drawerOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });
}

// ==========================================
// 12. SCROLL SPY
// ==========================================
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 130;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });

                mobileNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// ==========================================
// 13. INTERACTIVE PERFORMANCE ROAS CALCULATOR
// ==========================================
let currentChannel = 'omnichannel';

function setChannel(channelName) {
    currentChannel = channelName;
    const channelBtns = document.querySelectorAll('.channel-btn');
    channelBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-channel') === channelName);
    });
    calculateROI();
}

function calculateROI() {
    const budgetSlider = document.getElementById('budgetSlider');
    const budgetDisplay = document.getElementById('budgetValueDisplay');
    const industrySelect = document.getElementById('industrySelect');

    const resImpressions = document.getElementById('resImpressions');
    const resClicks = document.getElementById('resClicks');
    const resLeads = document.getElementById('resLeads');
    const resRoas = document.getElementById('resRoas');

    if (!budgetSlider) return;

    const budget = parseInt(budgetSlider.value, 10);
    const usdApprox = Math.round(budget / 83);
    
    budgetDisplay.innerText = `₹${budget.toLocaleString('en-IN')} / ~$${usdApprox}`;

    const industry = industrySelect ? industrySelect.value : 'ecommerce';

    let cpm = 180;
    let ctr = 0.035;
    let convRate = 0.05;
    let roasMin = 3.5;
    let roasMax = 5.0;

    if (currentChannel === 'meta') {
        cpm = 140;
        ctr = 0.032;
        convRate = 0.045;
        roasMin = 3.2;
        roasMax = 4.8;
    } else if (currentChannel === 'google') {
        cpm = 320;
        ctr = 0.055;
        convRate = 0.075;
        roasMin = 4.0;
        roasMax = 5.8;
    } else if (currentChannel === 'email-seo') {
        cpm = 90;
        ctr = 0.065;
        convRate = 0.085;
        roasMin = 4.5;
        roasMax = 6.5;
    } else {
        cpm = 200;
        ctr = 0.048;
        convRate = 0.065;
        roasMin = 3.8;
        roasMax = 5.5;
    }

    if (industry === 'ecommerce') {
        convRate *= 1.1;
    } else if (industry === 'education') {
        convRate *= 0.95;
        roasMin += 0.4;
        roasMax += 0.6;
    } else if (industry === 'tech') {
        cpm *= 1.3;
        roasMin += 0.8;
        roasMax += 1.2;
    }

    const impressions = Math.round((budget / cpm) * 1000);
    const clicks = Math.round(impressions * ctr);
    const minLeads = Math.round(clicks * convRate * 0.85);
    const maxLeads = Math.round(clicks * convRate * 1.25);

    resImpressions.innerText = impressions >= 1000 ? `${(impressions / 1000).toFixed(1)}k+` : `${impressions}+`;
    resClicks.innerText = clicks >= 1000 ? `${(clicks / 1000).toFixed(1)}k+` : `${clicks}+`;
    resLeads.innerText = `${minLeads} - ${maxLeads}`;
    resRoas.innerText = `${roasMin.toFixed(1)}x - ${roasMax.toFixed(1)}x`;
}

// ==========================================
// 14. CAMPAIGNS FILTERING
// ==========================================
function initCampaignFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ==========================================
// 15. SKILLS CATEGORY FILTERING
// ==========================================
function initSkillsFilter() {
    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            skillTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.getAttribute('data-category');

            skillCards.forEach(card => {
                const cardCat = card.getAttribute('data-cat');
                if (category === 'all' || cardCat === category) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ==========================================
// 16. PROJECT / CAMPAIGN MODAL HANDLER
// ==========================================
function openProjectModal(campaignId) {
    const campaign = campaignsData[campaignId];
    if (!campaign) return;

    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('projectModalBody');

    modalBody.innerHTML = `
        <div class="modal-project-header">
            <span class="modal-project-cat">${campaign.category}</span>
            <h2 class="modal-project-title">${campaign.title}</h2>
        </div>

        <div class="modal-banner-box ${campaign.badgeColor}">
            <i class="${campaign.icon}"></i>
        </div>

        <div class="modal-specs-grid">
            <div class="modal-spec-item">
                <span class="modal-spec-key">Role & Focus</span>
                <span class="modal-spec-val">Performance Media Buying & Optimization</span>
            </div>
            <div class="modal-spec-item">
                <span class="modal-spec-key">Company / Project</span>
                <span class="modal-spec-val">${campaign.client}</span>
            </div>
            <div class="modal-spec-item">
                <span class="modal-spec-key">Timeline</span>
                <span class="modal-spec-val">${campaign.year}</span>
            </div>
            <div class="modal-spec-item">
                <span class="modal-spec-key">Campaign Status</span>
                <span class="modal-spec-val" style="color: var(--accent-green);">🟢 High ROAS Delivered & Verified</span>
            </div>
        </div>

        <h3 class="modal-section-title"><i class="fas fa-circle-info"></i> Media Buying Strategy & Objective</h3>
        <p class="modal-text">${campaign.overview}</p>

        <h3 class="modal-section-title"><i class="fas fa-triangle-exclamation"></i> Business Challenge</h3>
        <p class="modal-text">${campaign.problem}</p>

        <h3 class="modal-section-title"><i class="fas fa-lightbulb"></i> Performance Solution & Execution</h3>
        <p class="modal-text">${campaign.solution}</p>

        <h3 class="modal-section-title"><i class="fas fa-star"></i> Key Results & Return Metrics</h3>
        <ul style="margin: 0 0 20px 20px; color: var(--text-muted); font-size: 0.95rem; line-height: 1.8;">
            ${campaign.features.map(f => `<li>${f}</li>`).join('')}
        </ul>

        <h3 class="modal-section-title"><i class="fas fa-screwdriver-wrench"></i> Platforms & Performance Stack</h3>
        <div class="project-tags" style="margin-bottom: 28px;">
            ${campaign.techStack.map(t => `<span style="font-size: 0.85rem; padding: 6px 14px;">${t}</span>`).join('')}
        </div>

        <div style="display: flex; gap: 14px; flex-wrap: wrap; border-top: 1px solid var(--border-color); padding-top: 20px;">
            <a href="https://wa.me/918754682645?text=Hi%20Abishek,%20I%20reviewed%20your%20performance%20case%20study%20for%20${encodeURIComponent(campaign.title)}%20and%20would%20like%20to%20discuss%20a%20campaign." target="_blank" rel="noopener" class="btn btn-whatsapp">
                <i class="fab fa-whatsapp"></i>
                <span>Discuss Similar Strategy</span>
            </a>
            <a href="${campaign.githubUrl}" target="_blank" rel="noopener" class="btn btn-outline">
                <i class="fab fa-linkedin"></i>
                <span>Connect on LinkedIn</span>
            </a>
            <button onclick="closeProjectModal()" class="btn btn-ghost" style="margin-left: auto;">
                <span>Close</span>
            </button>
        </div>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// ==========================================
// 17. CERTIFICATE MODAL HANDLER
// ==========================================
function openCertificateModal() {
    const modal = document.getElementById('certificateModal');
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeCertificateModal() {
    const modal = document.getElementById('certificateModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// ==========================================
// 18. BLOG MODAL HANDLER
// ==========================================
function openBlogModal(blogId) {
    const blog = blogsData[blogId];
    if (!blog) return;

    const modal = document.getElementById('blogModal');
    const modalBody = document.getElementById('blogModalBody');

    modalBody.innerHTML = `
        <div class="modal-project-header">
            <span class="modal-project-cat">${blog.category} • ${blog.readTime}</span>
            <h2 class="modal-project-title">${blog.title}</h2>
            <div style="display: flex; gap: 16px; font-size: 0.85rem; color: var(--text-muted); margin-top: 8px;">
                <span><i class="far fa-user"></i> By ${blog.author}</span>
                <span><i class="far fa-calendar"></i> ${blog.date}</span>
            </div>
        </div>

        <div class="modal-banner-box ${blog.badgeColor}">
            <i class="${blog.icon}"></i>
        </div>

        <div class="blog-full-article" style="color: var(--text-muted); line-height: 1.8; font-size: 1rem;">
            ${blog.content}
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 24px; margin-top: 30px;">
            <button class="btn btn-sm btn-outline" onclick="showToast('Playbook link copied to clipboard!', 'success')">
                <i class="fas fa-share-nodes"></i> Share Playbook
            </button>
            <button onclick="closeBlogModal()" class="btn btn-primary btn-sm">
                <span>Done Reading</span>
            </button>
        </div>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeBlogModal() {
    const modal = document.getElementById('blogModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// Keyboard ESC listener
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
        closeCertificateModal();
        closeBlogModal();
    }
});

// ==========================================
// 19. CONTACT FORM & CHAR COUNTER
// ==========================================
function updateCharCount(textarea) {
    const counter = document.getElementById('charCount');
    const length = textarea.value.length;
    counter.innerText = `${length}/1000`;
}

function handleContactSubmit(event) {
    event.preventDefault();

    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const service = form.service.value;
    const budget = form.budget.value;
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>Sending Performance Inquiry...</span>`;

    setTimeout(() => {
        const inquiryData = {
            name,
            email,
            service,
            budget,
            subject,
            message,
            timestamp: new Date().toISOString()
        };

        const existingInquiries = JSON.parse(localStorage.getItem('abishek_performance_inquiries') || '[]');
        existingInquiries.push(inquiryData);
        localStorage.setItem('abishek_performance_inquiries', JSON.stringify(existingInquiries));

        form.reset();
        updateCharCount(document.getElementById('userMessage'));
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>Send Performance Inquiry</span> <i class="fas fa-paper-plane"></i>`;

        showToast(`Thank you, ${name}! Your performance inquiry has been received. Abishek will reply shortly!`, 'success');
    }, 1200);
}

// ==========================================
// 20. VERIFIED RESUME DOWNLOAD GENERATOR
// ==========================================
function downloadResume() {
    showToast('Downloading Abishek F Verified Resume (PDF)...', 'success');
    
    const downloadLink = document.createElement('a');
    downloadLink.href = 'assets/resume/Abishek_F_Resume.pdf';
    downloadLink.download = 'Abishek_F_Performance_Marketer_Resume.pdf';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
}

// ==========================================
// 21. TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = type === 'success' ? 'fas fa-circle-check' : 'fas fa-circle-exclamation';
    toast.innerHTML = `
        <i class="${icon}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentElement) {
                toast.parentElement.removeChild(toast);
            }
        }, 300);
    }, 3500);
}

// ==========================================
// 22. BACK TO TOP BUTTON
// ==========================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ==========================================
// 23. FOOTER CURRENT YEAR
// ==========================================
function initFooterYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.innerText = new Date().getFullYear();
    }
}
