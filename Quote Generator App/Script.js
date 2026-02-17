document.addEventListener('DOMContentLoaded'), function() {
    const quoteForm = document.getElementById('quoteForm')};
    const quoteModal = new bootstrap.Modal(document.getElementById('quoteModal'));
    const getQuoteButtons = document.querySelectorAll('.get-quote');

    // Pre-fill destination when clicking "Get Quote" on destination card
    getQuoteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const dest = this.dataset.destination;
            document.getElementById('destination').value = dest;
        });
    });

    // Form submission to generate quote
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            travelers: document.getElementById('travelers').value,
            destination: document.getElementById('destination').value,
            startDate: document.getElementById('startDate').value,
            duration: document.getElementById('duration').value,
            preferences: document.getElementById('preferences').value
        };

        // Simulate quote generation based on destination
        const quotes = generateQuote(formData);
        document.getElementById('modalTitle').textContent = `Quote for ${formData.destination} - ${formData.name}`;
        document.getElementById('quoteContent').innerHTML = quotes;
        quoteModal.show();

        // In a real app, send form data to backend here (e.g., fetch('/api/quote', {method: 'POST', body: JSON.stringify(formData)}))
    });

    function generateQuote(data) {
        const destData = getDestinationData(data.destination);
        const basePrice = 5000 * parseInt(data.travelers); // Base price per traveler
        const duration = parseInt(data.duration);

        let html = `
            <h6>Personal Details:</h6>
            <p><strong>Name:</strong> ${data.name} | <strong>Travelers:</strong> ${data.travelers} | <strong>Dates:</strong> ${data.startDate} for ${data.duration} days</p>
            <p><strong>Preferences:</strong> ${data.preferences}</p>
            
            <h6>Itinerary for ${data.destination} (${duration} Days):</h6>
        `;

        destData.itinerary.forEach((day, index) => {
            html += `<div class="itinerary-item"><strong>Day ${index + 1}:</strong> ${day}</div>`;
        });

        html += `
            <h6>Inclusions:</h6>
            <ul>
                ${destData.inclusions.map(inc => `<li>${inc}</li>`).join('')}
            </ul>
            <h6>Exclusions:</h6>
            <ul>
                ${destData.exclusions.map(exc => `<li>${exc}</li>`).join('')}
            </ul>
            
            <h6>Package Options (Prices for ${data.travelers} travelers, incl. taxes):</h6>
        `;

        destData.packages.forEach(pkg => {
            const price = basePrice * (pkg.multiplier || 1) * duration / 5; // Simple price calc
            html += `
                <div class="package-option">
                    <h6>${pkg.name} - ₹${price.toLocaleString()}</h6>
                    <img src="${pkg.hotelImg}" alt="${pkg.hotelName}" class="hotel-img mb-2">
                    <p><strong>Hotel:</strong> ${pkg.hotelName} (${pkg.stars}★) - ${pkg.description}</p>
                    <p><strong>Highlights:</strong> ${pkg.highlights}</p>
                </div>
            `;
        });

        html += `<p class="text-muted">Contact us at info@yourtourism.com or ${data.phone} for booking. This is a simulated quote—customize further!</p>`;

        return html;
    }

    function getDestinationData(destination) {
        const data = {
            goa: {
                itinerary: [
                    "Day 1: Arrival in Goa, transfer to beach resort, evening at Baga Beach.",
                    "Day 2: Explore North Goa - Fort Aguada, Anjuna Beach.",
                    "Day 3: South Goa temples and spice plantation tour.",
                    "Day 4: Water sports and relaxation.",
                    "Day 5: Departure."
                ],
                inclusions: ["Accommodation", "Meals (Breakfast)", "Sightseeing", "Transfers"],
                exclusions: ["Personal expenses", "Adventure activities", "Flights"],
                packages: [
                    { name: "Budget", multiplier: 1, hotelName: "Beachside Inn", stars: 3, description: "Standard room with sea view.", highlights: "Basic amenities.", hotelImg: "https://source.unsplash.com/300x150/?budget hotel goa" },
                    { name: "Standard", multiplier: 1.5, hotelName: "Ocean View Resort", stars: 4, description: "Deluxe room with pool access.", highlights: "Spa and beach activities.", hotelImg: "https://source.unsplash.com/300x150/?resort goa" },
                    { name: "Luxury", multiplier: 2, hotelName: "Grand Palace Hotel", stars: 5, description: "Suite with private balcony.", highlights: "Fine dining and yacht rides.", hotelImg: "https://source.unsplash.com/300x150/?luxury hotel goa" },
                    { name: "Premium", multiplier: 2.5, hotelName: "Elite Villas", stars: 5, description: "Villa with jacuzzi.", highlights: "Personal butler service.", hotelImg: "https://source.unsplash.com/300x150/?villa goa" }
                ]
            },
            kerala: {
                itinerary: [
                    "Day 1: Arrival in Kochi, houseboat cruise.",
                    "Day 2: Backwaters and Alleppey.",
                    "Day 3: Munnar hill station tea plantations.",
                    "Day 4: Wildlife safari in Periyar.",
                    "Day 5: Departure from Kochi."
                ],
                inclusions: ["Accommodation", "All meals", "Boat rides", "Guided tours"],
                exclusions: ["Alcohol", "Shopping", "Airfare"],
                packages: [
                    { name: "Budget", multiplier: 1, hotelName: "Backwater Lodge", stars: 3, description: "Cozy rooms near canals.", highlights: "Houseboat stay.", hotelImg: "https://source.unsplash.com/300x150/?budget kerala" },
                    { name: "Standard", multiplier: 1.5, hotelName: "Green Valley Resort", stars: 4, description: "Ayurveda spa included.", highlights: "Nature walks.", hotelImg: "https://source.unsplash.com/300x150/?resort kerala" },
                    { name: "Luxury", multiplier: 2, hotelName: "Spice Coast Palace", stars: 5, description: "Heritage suite.", highlights: "Private cruises.", hotelImg: "https://source.unsplash.com/300x150/?luxury kerala" },
                    { name: "Premium", multiplier: 2.5, hotelName: "Ayur Heritage", stars: 5, description: "Villa with infinity pool.", highlights: "Full Ayurveda treatment.", hotelImg: "https://source.unsplash.com/300x150/?villa kerala" }
                ]
            },
            rajasthan: {
                itinerary: [
                    "Day 1: Arrival in Jaipur, Amber Fort.",
                    "Day 2: City Palace and Hawa Mahal.",
                    "Day 3: Udaipur lakes and palaces.",
                    "Day 4: Jodhpur Mehrangarh Fort.",
                    "Day 5: Departure."
                ],
                inclusions: ["Heritage stays", "Meals", "Camel safaris", "Transfers"],
                exclusions: ["Entry fees", "Shopping", "Train tickets"],
                packages: [
                    { name: "Budget", multiplier: 1, hotelName: "Royal Guest House", stars: 3, description: "Traditional haveli room.", highlights: "Local cuisine.", hotelImg: "https://source.unsplash.com/300x150/?budget rajasthan" }
                ]
            }
        }
    }