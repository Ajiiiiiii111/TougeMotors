const cars = [
    {
        image: "supra.png",
        name: "Toyota Supra",
        model: "2024 Model",
        price: "₱3,500,000",
        brand: "Toyota",
        type: "Sports Car",
        engine: "3.0L Turbocharged Inline-6",
        horsepower: "382 hp",
        torque: "500 Nm",
        transmission: "8-Speed Automatic",
        drivetrain: "RWD",
        topSpeed: "250 km/h",
        acceleration: "4.1 seconds (0-100 km/h)",
        color: "Horizon Blue Metallic",
        status: "Available"
    },
    {
        image: "nissan.png",
        name: "Nissan GT-R",
        model: "2024 Model",
        price: "₱7,500,000",
        brand: "Nissan",
        type: "Super Car",
        engine: "3.8L Twin-Turbocharged V6",
        horsepower: "565 hp",
        torque: "637 Nm",
        transmission: "6-Speed Dual-Clutch",
        drivetrain: "AWD",
        topSpeed: "315 km/h",
        acceleration: "2.7 seconds (0-100 km/h)",
        color: "Vibrant Red",
        status: "Available"
    },
    {
        image: "ford.png",
        name: "Ford Mustang",
        model: "2024 Model",
        price: "₱4,200,000",
        brand: "Ford",
        type: "Muscle Car",
        engine: "5.0L Naturally Aspirated V8",
        horsepower: "450 hp",
        torque: "529 Nm",
        transmission: "6-Speed Manual",
        drivetrain: "RWD",
        topSpeed: "249 km/h",
        acceleration: "4.2 seconds (0-100 km/h)",
        color: "Carbonized Gray Metallic",
        status: "Available"
    },
    {
        image: "porschee.png",
        name: "Porsche 911",
        model: "2023 Model",
        price: "₱11,800,000",
        brand: "Porsche",
        type: "Sports Car",
        engine: "3.0L Twin-Turbocharged Flat-6",
        horsepower: "379 hp",
        torque: "450 Nm",
        transmission: "8-Speed PDK",
        drivetrain: "RWD",
        topSpeed: "293 km/h",
        acceleration: "4.0 seconds (0-100 km/h)",
        color: "Mamba Green Metallic",
        status: "Available"
    },
    {
        image: "mazdaa.png",
        name: "Mazda MX-5 Miata",
        model: "2022 Model",
        price: "₱1,990,000",
        brand: "Mazda",
        type: "Roadster",
        engine: "2.0L Naturally Aspirated Inline-4",
        horsepower: "181 hp",
        torque: "205 Nm",
        transmission: "6-Speed Manual",
        drivetrain: "RWD",
        topSpeed: "214 km/h",
        acceleration: "6.5 seconds (0-100 km/h)",
        color: "Jet Black Mica",
        status: "Available"
    },
    {
        image: "bmw.png",
        name: "BMW M3",
        model: "2021 Model",
        price: "₱9,500,000",
        brand: "BMW",
        type: "Sports Sedan",
        engine: "3.0L Twin-Turbocharged Inline-6",
        horsepower: "503 hp",
        torque: "650 Nm",
        transmission: "8-Speed M Steptronic",
        drivetrain: "RWD",
        topSpeed: "290 km/h",
        acceleration: "3.9 seconds (0-100 km/h)",
        color: "Brooklyn Grey Metallic",
        status: "Available"
    },
    {
        image: "toyotagr86.png",
        name: "Toyota GR86",
        model: "2020 Model",
        price: "₱2,100,000",
        brand: "Toyota",
        type: "Sports Car",
        engine: "2.4L Naturally Aspirated Flat-4",
        horsepower: "228 hp",
        torque: "250 Nm",
        transmission: "6-Speed Manual",
        drivetrain: "RWD",
        topSpeed: "226 km/h",
        acceleration: "6.3 seconds (0-100 km/h)",
        color: "Ignition Red",
        status: "Available"
    },
    {
        image: "nissan-z.png",
        name: "Nissan Z",
        model: "2023 Model",
        price: "₱3,500,000",
        brand: "Nissan",
        type: "Sports Car",
        engine: "3.0L Twin-Turbocharged V6",
        horsepower: "400 hp",
        torque: "475 Nm",
        transmission: "9-Speed Automatic",
        drivetrain: "RWD",
        topSpeed: "250 km/h",
        acceleration: "4.5 seconds (0-100 km/h)",
        color: "Gun Metallic Gray",
        status: "Available"
    }
];

const sliderCars = [
    { image: "supra.png",  name: "Toyota Supra", model: "2024 Model", price: "₱3,500,000" },
    { image: "nissan.png",    name: "Nissan GT-R",  model: "2024 Model", price: "₱7,500,000" },
    { image: "ford.png",name: "Ford Mustang", model: "2024 Model", price: "₱4,200,000" },
    { image: "porschee.png", name: "Porsche 911", model: "2023 Model", price: "₱11,800,000" },
    { image: "mazdaa.png", name: "Mazda MX-5 Miata", model: "2022 Model", price: "₱1,990,000" },
    { image: "bmw.png", name: "BMW M3", model: "2021 Model", price: "₱9,500,000" },
    { image: "toyotagr86.png", name: "Toyota GR86", model: "2020 Model", price: "₱2,100,000" },
    { image: "nissan-z.png", name: "Nissan Z", model: "2023 Model", price: "₱3,500,000" }
    
];





const container = document.getElementById("card-container");

cars.forEach(car => {
    console.log(car);
});

cars.forEach(car => {
    container.innerHTML += `
        <div class="card">
            <img src="${car.image}" alt="${car.name}">
            <div class="card-content">
                <h2>${car.name}</h2>
                <h3>${car.price}</h3>
                <button class="view-btn"
                    data-image="${car.image}"
                    data-name="${car.name}"
                    data-model="${car.model}"
                    data-price="${car.price}"
                    data-brand="${car.brand}"
                    data-type="${car.type}"
                    data-engine="${car.engine}"
                    data-hp="${car.horsepower}"
                    data-torque="${car.torque}"
                    data-transmission="${car.transmission}"
                    data-drivetrain="${car.drivetrain}"
                    data-topspeed="${car.topSpeed}"
                    data-accel="${car.acceleration}"
                    data-color="${car.color}"
                    data-status="${car.status}">
                    View Details
                </button>
            </div>
        </div>
    `;
});


let currentIndex = 1;

const carImage = document.getElementById("carImage");
const carName  = document.getElementById("carName");
const carModel = document.getElementById("carModel");
const carPrice = document.getElementById("carPrice"); // ✅ add this

function updateSlider() {
    const car = sliderCars[currentIndex];

    // fade out
    carImage.style.opacity = '0';

    setTimeout(() => {
        carImage.src         = car.image;
        carImage.alt         = car.name;
        carName.textContent  = car.name;
        carModel.textContent = car.model;
        carPrice.textContent = car.price;

        // fade in
        carImage.style.opacity = '1';
    }, 300);
}
document.getElementById("next").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % sliderCars.length;
    updateSlider();
});

document.getElementById("prev").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + sliderCars.length) % sliderCars.length;
    updateSlider();
});



const modal       = document.getElementById("modal");
const modalClose  = document.getElementById("modalClose");

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("view-btn")) {
        const d = e.target.dataset;

        document.getElementById("modalImage").src          = d.image;
        document.getElementById("modalName").textContent   = d.name;
        document.getElementById("modalPrice").textContent  = d.price;
        document.getElementById("modalBrand").textContent  = d.brand;
        document.getElementById("modalType").textContent   = d.type;
        document.getElementById("modalModel").textContent  = d.model;
        document.getElementById("modalEngine").textContent = d.engine;
        document.getElementById("modalHp").textContent     = d.hp;
        document.getElementById("modalTorque").textContent = d.torque;
        document.getElementById("modalTransmission").textContent = d.transmission;
        document.getElementById("modalDrivetrain").textContent   = d.drivetrain;
        document.getElementById("modalTopSpeed").textContent     = d.topspeed;
        document.getElementById("modalAccel").textContent        = d.accel;
        document.getElementById("modalColor").textContent        = d.color;
        document.getElementById("modalStatus").textContent       = d.status;

        modal.classList.add("active");
    }
});

// Close when clicking X
modalClose.addEventListener("click", () => {
    modal.classList.remove("active");
});

// Close when clicking outside the box
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});



// navbar

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

//smoooth

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });
  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    toggle.classList.remove('open');
    links.classList.remove('open');
  }));


// Auto slide every 2 seconds
setInterval(() => {
    currentIndex = (currentIndex + 1) % sliderCars.length;
    updateSlider();
}, 4000);