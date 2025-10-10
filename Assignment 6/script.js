// Package Data Array
        const packages = [
            { id: 'P001', destination: 'Maldives Paradise', durationDays: 7, basePrice: 2500, season: 'peak' },
            { id: 'P002', destination: 'Swiss Alps Adventure', durationDays: 10, basePrice: 3200, season: 'off' },
            { id: 'P003', destination: 'Tokyo Cultural Tour', durationDays: 5, basePrice: 1800, season: 'peak' },
            { id: 'P004', destination: 'Bali Beach Retreat', durationDays: 6, basePrice: 1500, season: 'shoulder' },
            { id: 'P005', destination: 'Paris Romantic Getaway', durationDays: 4, basePrice: 2200, season: 'shoulder' },
            { id: 'P006', destination: 'Dubai Luxury Experience', durationDays: 5, basePrice: 2800, season: 'peak' },
            { id: 'P007', destination: 'Iceland Northern Lights', durationDays: 8, basePrice: 3500, season: 'off' },
            { id: 'P008', destination: 'Santorini Greek Islands', durationDays: 6, basePrice: 2100, season: 'shoulder' }
        ];

        // Must-Visit Places
        const mustVisitPlaces = [
            'Eiffel Tower, Paris - Iconic symbol of romance',
            'Great Wall of China - Ancient wonder stretching thousands of miles',
            'Machu Picchu, Peru - Mysterious Incan citadel in the clouds',
            'Taj Mahal, India - Monument of eternal love',
            'Grand Canyon, USA - Nature\'s spectacular masterpiece',
            'Northern Lights, Iceland - Mesmerizing celestial display',
            'Great Barrier Reef, Australia - Underwater paradise',
            'Petra, Jordan - Rose-red city carved in stone'
        ];

        // Gallery Data with data-large attribute
        const galleryImages = [
            { thumb: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400', large: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200', caption: 'Mountain Adventure', alt: 'Beautiful mountain landscape' },
            { thumb: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400', large: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200', caption: 'Tropical Paradise', alt: 'Tropical beach destination' },
            { thumb: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400', large: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1200', caption: 'City Lights', alt: 'Urban city skyline' },
            { thumb: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=400', large: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1200', caption: 'Desert Safari', alt: 'Desert landscape adventure' },
            { thumb: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', large: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200', caption: 'Arctic Wonderland', alt: 'Snowy mountain peaks' },
            { thumb: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=400', large: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=1200', caption: 'Historic Temples', alt: 'Ancient temple architecture' }
        ];

        // Calculate Final Price Function
        function calculateFinalPrice(basePrice, season) {
            let finalPrice = basePrice;
            const today = new Date();
            const dayOfWeek = today.getDay();
            
            // Seasonal multiplier using switch
            switch(season) {
                case 'peak':
                    finalPrice *= 1.3;
                    break;
                case 'shoulder':
                    finalPrice *= 1.1;
                    break;
                case 'off':
                    finalPrice *= 0.85;
                    break;
                default:
                    finalPrice *= 1.0;
            }
            
            // Weekend surcharge
            if(dayOfWeek === 6 || dayOfWeek === 0) {
                finalPrice += 150;
            }
            
            return Math.round(finalPrice);
        }

        // Render Packages Table
        function renderPackagesTable() {
            const tbody = document.getElementById('packagesBody');
            tbody.innerHTML = '';
            
            packages.forEach(pkg => {
                const finalPrice = calculateFinalPrice(pkg.basePrice, pkg.season);
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${pkg.id}</td>
                    <td>${pkg.destination}</td>
                    <td>${pkg.durationDays}</td>
                    <td>$${pkg.basePrice}</td>
                    <td>${pkg.season.charAt(0).toUpperCase() + pkg.season.slice(1)}</td>
                    <td><strong>$${finalPrice}</strong></td>
                `;
                tbody.appendChild(row);
            });
        }

        // Render Must-Visit Places
        function renderMustVisit() {
            const list = document.getElementById('mustVisitList');
            list.innerHTML = '';
            
            for(let i = 0; i < mustVisitPlaces.length; i++) {
                const li = document.createElement('li');
                li.textContent = mustVisitPlaces[i];
                list.appendChild(li);
            }
        }

        // Populate Package Dropdown
        function populatePackageDropdown() {
            const select = document.getElementById('package');
            
            packages.forEach(pkg => {
                const option = document.createElement('option');
                option.value = pkg.id;
                option.textContent = `${pkg.destination} - ${pkg.durationDays} days - $${pkg.basePrice}`;
                option.dataset.basePrice = pkg.basePrice;
                option.dataset.duration = pkg.durationDays;
                select.appendChild(option);
            });
        }

        // Booking Price Calculation
        function calculateBookingPrice() {
            const packageSelect = document.getElementById('package');
            const checkInDate = document.getElementById('checkIn').value;
            const checkOutDate = document.getElementById('checkOut').value;
            const guests = parseInt(document.getElementById('guests').value) || 1;
            const promoCode = document.getElementById('promoCode').value.toUpperCase();
            
            if(!packageSelect.value || !checkInDate || !checkOutDate) {
                document.getElementById('totalPrice').textContent = '0';
                return;
            }
            
            const selectedOption = packageSelect.options[packageSelect.selectedIndex];
            const basePrice = parseFloat(selectedOption.dataset.basePrice);
            
            // Calculate nights
            const checkIn = new Date(checkInDate);
            const checkOut = new Date(checkOutDate);
            const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
            
            if(nights <= 0) {
                document.getElementById('totalPrice').textContent = '0';
                return;
            }
            
            let totalPrice = basePrice;
            
            // Guests multiplier
            if(guests > 2) {
                totalPrice *= (1 + (guests - 2) * 0.2);
            }
            
            // Promo code discount using switch/case
            switch(promoCode) {
                case 'EARLYBIRD':
                    totalPrice *= 0.9;
                    break;
                case 'SUMMER25':
                    totalPrice *= 0.75;
                    break;
                case 'FAMILY':
                    totalPrice *= 0.85;
                    break;
                case 'LUXURY':
                    totalPrice *= 0.95;
                    break;
            }
            
            document.getElementById('totalPrice').textContent = Math.round(totalPrice);
        }

        // Form Validation
        function validateForm() {
            let isValid = true;
            
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const checkIn = document.getElementById('checkIn').value;
            const checkOut = document.getElementById('checkOut').value;
            
            // Name validation
            if(fullName.length < 3) {
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('nameError').style.display = 'none';
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailRegex.test(email)) {
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('emailError').style.display = 'none';
            }
            
            // Phone validation
            const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
            if(!phoneRegex.test(phone)) {
                document.getElementById('phoneError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('phoneError').style.display = 'none';
            }
            
            // Date validation
            if(!checkIn) {
                document.getElementById('checkInError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('checkInError').style.display = 'none';
            }
            
            if(!checkOut || new Date(checkOut) <= new Date(checkIn)) {
                document.getElementById('checkOutError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('checkOutError').style.display = 'none';
            }
            
            // Disable/enable submit button
            document.getElementById('submitBtn').disabled = !isValid;
            
            return isValid;
        }

        // Render Gallery
        function renderGallery() {
            const gallery = document.getElementById('galleryGrid');
            gallery.innerHTML = '';
            
            galleryImages.forEach((img, index) => {
                const item = document.createElement('div');
                item.className = 'gallery-item';
                item.setAttribute('data-large', img.large);
                item.setAttribute('data-caption', img.caption);
                item.setAttribute('data-alt', img.alt);
                                item.innerHTML = `
                    <img src="${img.thumb}" alt="${img.alt}">
                    <div class="caption">${img.caption}</div>
                `;
                item.addEventListener('click', () => openModal(img.large, img.caption, img.alt));
                gallery.appendChild(item);
            });
        }

        // Open Modal for Gallery
        function openModal(imageSrc, caption, alt) {
            const modal = document.getElementById('imageModal');
            const modalImg = document.getElementById('modalImage');
            const modalCaption = document.getElementById('modalCaption');

            modal.style.display = 'block';
            modalImg.src = imageSrc;
            modalImg.alt = alt;
            modalCaption.textContent = caption;
        }

        // Close Modal
        function closeModal() {
            document.getElementById('imageModal').style.display = 'none';
        }

        // Toggle Gallery View (Grid/List)
        function toggleGalleryView(viewType) {
            const gallery = document.getElementById('galleryGrid');
            if (viewType === 'grid') {
                gallery.classList.remove('list-view');
                gallery.classList.add('grid-view');
            } else {
                gallery.classList.remove('grid-view');
                gallery.classList.add('list-view');
            }
        }

        // Navigation Logic
        function navigateTo(pageId) {
            const pages = document.querySelectorAll('.page');
            const links = document.querySelectorAll('.nav-link');

            pages.forEach(page => page.classList.remove('active'));
            links.forEach(link => link.classList.remove('active'));

            document.getElementById(pageId).classList.add('active');
            document.querySelector(`.nav-link[data-page="${pageId}"]`).classList.add('active');
        }

        // Navigation Clicks
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                navigateTo(page);
            });
        });

        // Booking Form Events
        document.getElementById('package').addEventListener('change', calculateBookingPrice);
        document.getElementById('checkIn').addEventListener('change', calculateBookingPrice);
        document.getElementById('checkOut').addEventListener('change', calculateBookingPrice);
        document.getElementById('guests').addEventListener('input', calculateBookingPrice);
        document.getElementById('promoCode').addEventListener('input', calculateBookingPrice);

        document.getElementById('bookingForm').addEventListener('input', validateForm);

        document.getElementById('bookingForm').addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm()) {
                alert('🎉 Booking completed successfully! We’ll contact you soon.');
                this.reset();
                document.getElementById('totalPrice').textContent = '0';
                document.getElementById('submitBtn').disabled = true;
            }
        });

        // Initialization on Page Load
        window.addEventListener('DOMContentLoaded', () => {
            renderPackagesTable();
            renderMustVisit();
            populatePackageDropdown();
            renderGallery();
            validateForm();
        });
