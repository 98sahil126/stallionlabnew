 let ldrsCurrentIndex = 0;
        let ldrsAutoSlideInterval;
        let ldrsIsTransitioning = false;

        const ldrsTeamData = {
            ben: {
                name: "Ben Boling",
                title: "Chief Operating Officer",
                content: `
                    <h4>Experience</h4>
                    <p>Ben brings over 25 years of operational excellence to our organization. His career spans multiple industries including healthcare, manufacturing, and technology services.</p>
                    
                    <h4>Key Achievements</h4>
                    <ul>
                        <li>Led operational transformations resulting in 40% efficiency improvements</li>
                        <li>Implemented award-winning quality management systems</li>
                        <li>Managed teams of over 500 employees across multiple locations</li>
                    </ul>
                    
                    <h4>Education</h4>
                    <p>MBA in Operations Management, Harvard Business School<br>
                    BS in Industrial Engineering, MIT</p>
                `
            },
            yoarrys: {
                name: "Yoarrys Rivera",
                title: "VP of Quality and Compliance",
                content: `
                    <h4>Experience</h4>
                    <p>Yoarrys has dedicated her career to establishing and maintaining the highest standards of quality and compliance across complex regulatory environments.</p>
                    
                    <h4>Key Achievements</h4>
                    <ul>
                        <li>Successfully navigated 50+ regulatory audits with zero findings</li>
                        <li>Developed comprehensive compliance frameworks adopted industry-wide</li>
                        <li>Led quality initiatives resulting in 99.7% customer satisfaction rates</li>
                    </ul>
                    
                    <h4>Education</h4>
                    <p>Master's in Quality Assurance, Stanford University<br>
                    Certified Quality Manager (CQM), ASQ</p>
                `
            },
            brittany: {
                name: "Brittany Siqueiros",
                title: "SVP, Business Development",
                content: `
                    <h4>Experience</h4>
                    <p>Brittany has a proven track record of driving revenue growth and forging strategic partnerships that expand market presence and create lasting value.</p>
                    
                    <h4>Key Achievements</h4>
                    <ul>
                        <li>Generated over $200M in new business revenue</li>
                        <li>Established partnerships with Fortune 500 companies</li>
                        <li>Built and led high-performing sales teams across North America</li>
                    </ul>
                    
                    <h4>Education</h4>
                    <p>MBA in Marketing and Strategy, Wharton School<br>
                    BA in Business Administration, UCLA</p>
                `
            },
            john: {
                name: "John Smith",
                title: "CEO",
                content: `
                    <h4>Experience</h4>
                    <p>John has over 30 years of executive leadership experience, driving innovation and sustainable growth across multiple organizations.</p>
                    
                    <h4>Key Achievements</h4>
                    <ul>
                        <li>Scaled company from startup to industry leader</li>
                        <li>Successfully led three company acquisitions</li>
                        <li>Recognized as "CEO of the Year" by industry publications</li>
                    </ul>
                    
                    <h4>Education</h4>
                    <p>MBA, Stanford Graduate School of Business<br>
                    BS in Engineering, Cornell University</p>
                `
            }
        };

        // Clone cards for infinite loop on page load
        function ldrsInitCarousel() {
            const track = document.getElementById('ldrsCarouselTrack');
            const cards = Array.from(track.children);
            const originalCardCount = cards.length;
            
            // Clone all cards and append them
            cards.forEach(card => {
                const clone = card.cloneNode(true);
                track.appendChild(clone);
            });
            
            // Store original count for loop detection
            track.dataset.originalCount = originalCardCount;
        }

        function ldrsCarouselMove(direction) {
            if (ldrsIsTransitioning) return;
            
            const track = document.getElementById('ldrsCarouselTrack');
            const originalCount = parseInt(track.dataset.originalCount);
            const cards = track.children;
            const cardWidth = cards[0].offsetWidth;
            const gap = 30;

            ldrsIsTransitioning = true;
            ldrsCurrentIndex += direction;

            // Apply smooth transition
            const offset = -(ldrsCurrentIndex * (cardWidth + gap));
            track.style.transform = `translateX(${offset}px)`;

            // After animation completes, check if we need to loop
            setTimeout(() => {
                // If we've moved past the original set, reset to beginning
                if (ldrsCurrentIndex >= originalCount) {
                    track.style.transition = 'none';
                    ldrsCurrentIndex = 0;
                    track.style.transform = `translateX(0px)`;
                    setTimeout(() => {
                        track.style.transition = 'transform 0.5s ease-in-out';
                    }, 50);
                } 
                // If we've moved before the first card, jump to the end of original set
                else if (ldrsCurrentIndex < 0) {
                    track.style.transition = 'none';
                    ldrsCurrentIndex = originalCount - 1;
                    const offset = -(ldrsCurrentIndex * (cardWidth + gap));
                    track.style.transform = `translateX(${offset}px)`;
                    setTimeout(() => {
                        track.style.transition = 'transform 0.5s ease-in-out';
                    }, 50);
                }
                
                ldrsIsTransitioning = false;
            }, 500);

            ldrsResetAutoSlide();
        }

        function ldrsGetVisibleCards() {
            const width = window.innerWidth;
            if (width <= 768) return 1;
            if (width <= 1024) return 2;
            return 3;
        }

        function ldrsAutoSlide() {
            ldrsAutoSlideInterval = setInterval(() => {
                ldrsCarouselMove(1);
            }, 5000);
        }

        function ldrsResetAutoSlide() {
            clearInterval(ldrsAutoSlideInterval);
            ldrsAutoSlide();
        }

        function ldrsOpenModal(person) {
            const modal = document.getElementById('ldrsModalOverlay');
            const data = ldrsTeamData[person];
            
            document.getElementById('ldrsModalName').textContent = data.name;
            document.getElementById('ldrsModalTitle').textContent = data.title;
            document.getElementById('ldrsModalBody').innerHTML = data.content;
            
            modal.classList.add('ldrs-modal-active');
            document.body.style.overflow = 'hidden';
            
            clearInterval(ldrsAutoSlideInterval);
        }

        function ldrsCloseModal() {
            const modal = document.getElementById('ldrsModalOverlay');
            modal.classList.remove('ldrs-modal-active');
            document.body.style.overflow = 'auto';
            
            ldrsAutoSlide();
        }

        // Close modal when clicking outside
        document.getElementById('ldrsModalOverlay').addEventListener('click', function(e) {
            if (e.target === this) {
                ldrsCloseModal();
            }
        });

        // Initialize carousel and start auto-slide on load
        window.addEventListener('load', () => {
            ldrsInitCarousel();
            ldrsAutoSlide();
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            const track = document.getElementById('ldrsCarouselTrack');
            track.style.transform = 'translateX(0)';
            ldrsCurrentIndex = 0;
        });