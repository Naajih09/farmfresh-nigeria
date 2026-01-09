import React from "react";

/* ---------------- LOCAL NIGERIAN PRODUCE ---------------- */
const products = [
  {
    id: 1,
    name: "Local Ofada Rice",
    price: "₦48,000 / 50kg bag",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
    message: "I want to order 1 bag of Ofada Rice"
  },
  {
    id: 2,
    name: "Fresh Tomatoes (Mile 12)",
    price: "₦3,500 / basket",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    message: "I want to order a basket of fresh tomatoes"
  },
  {
    id: 3,
    name: "Red Pepper (Ata Rodo)",
    price: "₦2,800 / basket",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea",
    message: "I want to order red pepper (Ata Rodo)"
  },
  {
    id: 4,
    name: "White Yam",
    price: "₦1,200 / tuber",
    image: "https://images.unsplash.com/photo-1631209121750-97b6b45cfe9c",
    message: "I want to order white yam"
  },
  {
    id: 5,
    name: "Garri (Ijebu)",
    price: "₦1,000 / paint",
    image: "https://images.unsplash.com/photo-1628595351029-c2bf17511435",
    message: "I want to order Ijebu Garri"
  },
  {
    id: 6,
    name: "Maize (Corn)",
    price: "₦650 / cob",
    image: "https://images.unsplash.com/photo-1602524207473-7a41a3c71d03",
    message: "I want to order fresh maize"
  }
];

const whatsappNumber = "2348080606734"; // Replace with your Nigerian number

/* ---------------- APP ---------------- */
export default function App() {
  return (
    <div className="font-sans text-gray-800 bg-white">
      <Navbar />
      <Hero />
      <Products />
      <HowItWorks />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------------- NAVBAR ---------------- */
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-4">
        <h1 className="text-xl sm:text-2xl font-bold text-green-700">FarmFresh Nigeria 🇳🇬</h1>
        <a
          href="#products"
          className="bg-green-700 hover:bg-green-800 transition text-white px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base font-semibold"
        >
          Shop Produce
        </a>
      </div>
    </nav>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-50 to-white px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
        Fresh Nigerian Farm Produce <br className="hidden md:block" />
        Delivered to Your Doorstep
      </h2>
      <p className="max-w-2xl mx-auto mb-8 text-gray-600 text-base sm:text-lg">
        Buy directly from local farmers across Nigeria. Fresh, affordable, and reliable.
      </p>
      <a
        href="#products"
        className="inline-block bg-green-700 hover:bg-green-800 transition transform hover:scale-105 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold shadow-lg text-sm sm:text-base"
      >
        Order via WhatsApp
      </a>
    </section>
  );
}

/* ---------------- PRODUCTS ---------------- */
function Products() {
  return (
    <section id="products" className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 max-w-7xl mx-auto">
      <h3 className="text-2xl sm:text-3xl font-bold text-center mb-4">Available Farm Produce</h3>
      <p className="text-center text-gray-600 mb-12 sm:mb-16">Prices are negotiable for bulk orders 🚚</p>

      <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-48 sm:h-56 w-full object-cover transform group-hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-4 sm:p-6">
              <h4 className="font-semibold text-lg sm:text-xl mb-1">{product.name}</h4>
              <p className="text-green-700 font-bold mb-4">{product.price}</p>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(product.message)}`}
                className="block text-center bg-green-600 hover:bg-green-700 transition text-white py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-semibold"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- HOW IT WORKS ---------------- */
function HowItWorks() {
  return (
    <section className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <h3 className="text-2xl sm:text-3xl font-bold text-center mb-12 sm:mb-14">How It Works</h3>

      <div className="max-w-6xl mx-auto grid gap-6 sm:gap-8 md:grid-cols-3 text-center">
        <Step number="1" title="Select Produce">
          Choose fresh produce from trusted Nigerian farmers.
        </Step>
        <Step number="2" title="Chat on WhatsApp">
          Place your order and agree on quantity & delivery.
        </Step>
        <Step number="3" title="Nationwide Delivery">
          We deliver across major cities and states in Nigeria.
        </Step>
      </div>
    </section>
  );
}

function Step({ number, title, children }) {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition">
      <div className="text-green-700 text-3xl sm:text-4xl font-extrabold mb-3 sm:mb-4">{number}</div>
      <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">{title}</h4>
      <p className="text-gray-600 text-sm sm:text-base">{children}</p>
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 max-w-3xl mx-auto text-center">
      <h3 className="text-2xl sm:text-3xl font-bold mb-6">About FarmFresh Nigeria</h3>
      <p className="text-gray-600 text-base sm:text-lg">
        FarmFresh Nigeria connects households, restaurants, and retailers
        directly with local farmers, ensuring fair prices, freshness, and
        support for Nigerian agriculture.
      </p>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  return (
    <section className="bg-green-700 text-white px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
      <h3 className="text-2xl sm:text-3xl font-bold mb-6">Ready to Place an Order?</h3>
      <p className="mb-8 text-base sm:text-lg">Chat with us on WhatsApp for instant response.</p>
      <a
        href={`https://wa.me/${whatsappNumber}`}
        className="inline-block bg-white text-green-700 hover:bg-gray-100 transition transform hover:scale-105 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base shadow-lg"
      >
        Chat on WhatsApp
      </a>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="text-center py-6 text-sm sm:text-base text-gray-500">
      © {new Date().getFullYear()} FarmFresh Nigeria 🇳🇬 · Supporting Local Farmers
    </footer>
  );
}
