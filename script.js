let allServices = [];

// JSON file se data fetch karna
async function loadServices() {
    try {
        const response = await fetch('services.json');
        allServices = await response.json();
        displayServices(allServices);
    } catch (error) {
        console.error("JSON load karne mein masla aaya:", error);
        document.getElementById('servicesContainer').innerHTML = 
            "<p style='color:#34d399;'>Barah-e-karam is app ko VS Code ke 'Live Server' extension par chalayein taake JSON file load ho sake.</p>";
    }
}

// Cards ko screen par dikhana
function displayServices(services) {
    const container = document.getElementById('servicesContainer');
    container.innerHTML = "";

    if (services.length === 0) {
        container.innerHTML = "<p>Koi service nahi mili.</p>";
        return;
    }

    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <div>
                <div class="service-icon">${service.icon}</div>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
            </div>
            <div class="card-footer">
                <span class="price">${service.price}</span>
                <button class="btn-primary" onclick="openBooking('${service.title}', '${service.price}')">Book Now</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Search Filter
document.getElementById('searchInput').addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    const filtered = allServices.filter(s => 
        s.title.toLowerCase().includes(keyword) || 
        s.description.toLowerCase().includes(keyword)
    );
    displayServices(filtered);
});

// Category Filter
document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');
        if (category === 'All') {
            displayServices(allServices);
        } else {
            const filtered = allServices.filter(s => s.category === category);
            displayServices(filtered);
        }
    });
});

// Modal Logic
const modal = document.getElementById('bookingModal');
const closeModal = document.getElementById('closeModal');

function openBooking(title, price) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalPrice').innerText = price;
    modal.style.display = 'flex';
}

closeModal.onclick = () => {
    modal.style.display = 'none';
};

window.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
};

// Form Submission
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('userName').value;
    const service = document.getElementById('modalTitle').innerText;
    
    alert(`Shukriya ${name}! Aap ki "${service}" ki booking confirm ho gayi hai. Hamara numainda jald rabta karega.`);
    modal.style.display = 'none';
    e.target.reset();
});

// App start karein
loadServices();
