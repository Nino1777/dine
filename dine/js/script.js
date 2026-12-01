document.addEventListener("DOMContentLoaded", () => {
const faders = document.querySelectorAll('.fade-in');
const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
    const eventBtns = document.querySelectorAll('.event-btn');
    const eventImages = document.querySelectorAll('.imgg');
    const titleEl = document.getElementById('event-title');
    const descEl = document.getElementById('event-desc');

    const eventData = {
        family: {
            title: "Family Gathering",
            desc: "We love catering for entire families. So please bring everyone along for a special meal with your loved ones. We’ll provide a memorable experience for all."
        },
        special: {
            title: "Special Events",
            desc: "Whether it's a romantic dinner or a special anniversary, we can arrange the perfect setting. Let us handle the details while you enjoy the moment."
        },
        social: {
            title: "Social Events",
            desc: "Are you looking to have a larger social event? No problem! We’re more than happy to cater for big parties. We'll guarantee a great time."
        }
    };

    eventBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            eventBtns.forEach(b => b.classList.remove('active'));
            eventImages.forEach(img => img.classList.remove('active'));
            btn.classList.add('active');

            const target = btn.getAttribute('data-target');
            const targetImg = document.getElementById(`img-${target}`);
            if (targetImg) {
                targetImg.classList.add('active');
            }

            titleEl.style.opacity = 0;
            descEl.style.opacity = 0;
            
            setTimeout(() => {
                titleEl.textContent = eventData[target].title;
                descEl.textContent = eventData[target].desc;
                
                titleEl.style.opacity = 1;
                descEl.style.opacity = 1;
            }, 300);
        });
    });
    titleEl.style.transition = "opacity 0.3s ease";
    descEl.style.transition = "opacity 0.3s ease";
});