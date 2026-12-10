
import Staff from "./Staff";
import { useState, useEffect } from "react";
import Queue from "./Queue";
import {
  ArrowRight,
  Clock,
  Scissors,
  CalendarDays,
  Star,
  Users,
  Menu,
  MapPin,
  Phone,
} from "lucide-react";

function App() {
  const [currentPath, setCurrentPath] = useState(
    window.location.pathname
  );

  // Listen for browser back and forward navigation
  useEffect(() => {
    const handleNavigation = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handleNavigation);

    return () => {
      window.removeEventListener("popstate", handleNavigation);
    };
  }, []);

  // Navigate between pages using permanent URLs
  const navigate = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
  };

  const joinQueue = () => {
    navigate("/queue");
  };

  const services = [
    {
      title: "Barbering",
      description: "Sharp fades, clean cuts and premium grooming.",
      icon: Scissors,
    },
    {
      title: "Hair & Salon",
      description: "Professional styling and hair care services.",
      icon: Star,
    },
    {
      title: "Spa & Massage",
      description: "Relax, recharge and enjoy personal care.",
      icon: CalendarDays,
    },
    {
      title: "Beauty Services",
      description: "Look good, feel confident and stand out.",
      icon: Users,
    },
  ];

  // CUSTOMER QUEUE PAGE
  if (currentPath === "/queue") {
    return <Queue onBack={() => navigate("/")} />;
  }

  // STAFF PORTAL
  if (currentPath === "/staff") {
    return <Staff />;
  }

  // HOMEPAGE
  return (
    <div className="min-h-screen bg-[#101010] text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5 border-b border-white/10">
        <div className="flex items-center">
          <img
            src="/jimmyjey-logo.png"
            alt="JimmyJey Barbers and Spa"
            className="h-14 md:h-16 w-auto object-contain"
          />
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#home" className="hover:text-red-500 transition">
            Home
          </a>
          <a href="#services" className="hover:text-red-500 transition">
            Services
          </a>
          <a href="#queue" className="hover:text-red-500 transition">
            Digital Queue
          </a>
          <a href="#contact" className="hover:text-red-500 transition">
            Contact
          </a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={joinQueue}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-3 rounded-md font-semibold transition"
          >
            Join Queue <ArrowRight size={18} />
          </button>

          <button
            onClick={() => navigate("/staff")}
            className="flex items-center gap-2 border border-red-600 text-red-500 hover:bg-red-600 hover:text-white px-5 py-3 rounded-md font-semibold transition"
          >
            Staff Portal
          </button>
        </div>

        <button
          onClick={joinQueue}
          className="md:hidden text-white"
          aria-label="Join queue"
        >
          <Menu size={26} />
        </button>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-[600px] flex items-center px-6 md:px-16 py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.95), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=85')",
        }}
      >
        <div className="max-w-3xl">
          <p className="text-red-500 font-bold tracking-[0.25em] uppercase mb-5">
            Premium Grooming Experience
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            YOUR STYLE.
            <br />
            YOUR TIME.
            <br />
            <span className="text-red-600">YOUR TURN.</span>
          </h2>

          <p className="text-gray-300 text-lg max-w-xl mb-8">
            Experience premium barbering, salon and spa services at JimmyJey.
            Join our digital queue and spend less time waiting.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={joinQueue}
              className="flex items-center gap-3 bg-red-600 hover:bg-red-700 px-7 py-4 rounded-md font-bold transition"
            >
              Join Digital Queue <ArrowRight size={20} />
            </button>

            <a
              href="#services"
              className="border border-white/30 hover:border-red-500 px-7 py-4 rounded-md font-bold transition"
            >
              Explore Services
            </a>
          </div>

          <div className="flex flex-wrap gap-8 mt-12 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <Clock className="text-red-500" size={20} />
              Less Waiting
            </div>

            <div className="flex items-center gap-2">
              <Star className="text-red-500" size={20} />
              Premium Service
            </div>

            <div className="flex items-center gap-2">
              <Users className="text-red-500" size={20} />
              Customer First
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 md:px-16 py-24">
        <div className="text-center mb-14">
          <p className="text-red-500 font-bold tracking-[0.25em] uppercase mb-3">
            What We Offer
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-4">
            OUR SERVICES
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto">
            Professional grooming and beauty services designed to help you
            look your best and feel confident.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="bg-[#1a1a1a] border border-white/10 hover:border-red-600 p-8 rounded-xl transition duration-300 hover:-translate-y-2"
              >
                <div className="bg-red-600/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="text-red-500" size={28} />
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-400 text-sm leading-6">
                  {service.description}
                </p>

                <button
                  onClick={joinQueue}
                  className="flex items-center gap-2 text-red-500 font-semibold text-sm mt-6 hover:text-red-400"
                >
                  Get Started <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* QUEUE CTA */}
      <section id="queue" className="px-6 md:px-16 pb-24">
        <div className="bg-gradient-to-r from-red-950 via-[#1b1b1b] to-[#111111] border border-red-900/40 rounded-2xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-red-500 font-bold tracking-[0.25em] uppercase mb-4">
              Smart Queue System
            </p>

            <h2 className="text-4xl md:text-5xl font-black mb-5">
              YOUR TIME
              <br />
              <span className="text-red-600">MATTERS.</span>
            </h2>

            <p className="text-gray-300 leading-7">
              Join the queue digitally, track your position and enjoy your
              grooming experience without unnecessary waiting.
            </p>
          </div>

          <button
            onClick={joinQueue}
            className="shrink-0 flex items-center gap-3 bg-red-600 hover:bg-red-700 px-8 py-5 rounded-md font-bold transition"
          >
            Join Queue Now <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="border-t border-white/10 px-6 md:px-16 py-10"
      >
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h2 className="text-2xl font-black">
              JIMMY<span className="text-red-600">JEY</span>
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Barbers & Spa — Your grooming destination.
            </p>
          </div>

          <div className="text-gray-400 text-sm space-y-3">
            <p className="flex items-center gap-2">
              <MapPin size={16} className="text-red-500" />
              Nakuru, Kenya
            </p>

            <p className="flex items-center gap-2">
              <Phone size={16} className="text-red-500" />
              Contact JimmyJey for bookings
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-gray-500 text-xs">
          © {new Date().getFullYear()} JimmyJey Barbers & Spa. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
