
import React, { useState, useEffect, useCallback, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  ChevronLeftIcon, ChevronRightIcon, MailIcon, MapPinIcon, MenuIcon, PhoneIcon, XIcon, FacebookIcon, InstagramIcon, LinkedInIcon
} from './components/Icons';
import { navLinks, whyUsData, servicesData, messagesData, clientsData, testimonialsData, enquiryServices } from './constants';

// HELPER TYPES
interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

// SECTION WRAPPER COMPONENT
const Section: React.FC<SectionProps> = ({ id, children, className = '' }) => (
  <section id={id} className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden ${className}`}>
    <div className="container mx-auto max-w-7xl">
      {children}
    </div>
  </section>
);

// SCROLL PROGRESS BAR
const ProgressBar: React.FC = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  const handleScroll = useCallback(() => {
    const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollPercentage(progress);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div className="fixed top-0 left-0 w-full h-1.5 z-50 bg-gray-200">
      <div
        className="h-full bg-gradient-to-r from-teal-400 to-blue-500"
        style={{ width: `${scrollPercentage}%`, transition: 'width 0.1s linear' }}
      />
    </div>
  );
};


// HEADER COMPONENT
const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    return (
        <header className="sticky top-0 z-40 bg-white shadow-lg">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="flex items-center">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk-zxO9LYRUAaVwjZ2jQQuZmUXyk9mIIzMWw&s" alt="Aviyana Finance Logo" className="h-12 w-auto" />
                        </a>
                    </div>
                    <nav className="hidden md:flex md:items-center md:space-x-8">
                        {navLinks.map((link) => {
                             if (link.id === 'enquiry') {
                                return (
                                    <button key={link.id} onClick={() => scrollToSection(link.id)} className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transform transition duration-300 whitespace-nowrap">
                                        {link.title}
                                    </button>
                                );
                            }
                            return(
                            <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }} className="font-semibold bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent hover:opacity-75 transition-all duration-300">
                                {link.title}
                            </a>
                        )})}
                    </nav>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 hover:text-teal-500">
                            {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} absolute top-20 left-0 w-full bg-white shadow-lg`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
                    {navLinks.map((link) => {
                        if (link.id === 'enquiry') {
                            return (
                                <button key={link.id} onClick={() => scrollToSection(link.id)} className="w-full text-center my-1 px-4 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-full shadow-lg text-base">
                                    {link.title}
                                </button>
                            );
                        }
                        return (
                         <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }} className="font-semibold bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent hover:opacity-75 transition-all duration-300 block px-3 py-2 rounded-md text-base">
                            {link.title}
                        </a>
                    )})}
                </div>
            </div>
        </header>
    );
};

// HERO SECTION
const HeroSection: React.FC = () => {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <Section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center text-center !py-0">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-gray-900 to-teal-900 animate-gradient-x z-0"></div>
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute bg-teal-500/10 rounded-full w-96 h-96 -top-20 -left-20 animate-blob filter blur-xl"></div>
                <div className="absolute bg-blue-500/10 rounded-full w-80 h-80 -bottom-20 -right-20 animate-blob animation-delay-2000 filter blur-xl"></div>
                <div className="absolute bg-pink-500/10 rounded-full w-72 h-72 bottom-20 left-40 animate-blob animation-delay-4000 filter blur-xl"></div>
            </div>
            <div className="absolute inset-0 bg-black/30 z-0"></div>
            <div className="relative z-10 p-4 animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                    Ensuring Planning, Execution & Compliances of All Your Financial Needs Under One Roof
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
                    Better Financial Control and Compliances is key to Business Success
                </p>
                <div className="flex justify-center space-x-4">
                    <button onClick={() => scrollToSection('services')} className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transform transition duration-300">
                        Explore Services
                    </button>
                    <button onClick={() => scrollToSection('contact')} className="px-8 py-3 bg-white/10 border-2 border-white text-white font-bold rounded-full shadow-lg hover:bg-white/20 hover:scale-105 transform transition duration-300">
                        Get in Touch
                    </button>
                </div>
            </div>
        </Section>
    );
};

// ABOUT US SECTION
const AboutUsSection: React.FC = () => (
    <Section id="about" className="bg-gray-900">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-teal-400">Aviyana Finance</span></h2>
                <p className="text-gray-300 mb-6">
                    Aviyana Finance, a division of Aviyana Ventures Pvt. Ltd., is your trusted partner for comprehensive financial solutions. We are dedicated to providing expert guidance and support to individuals, SMEs, and large enterprises, ensuring robust financial health and strict adherence to compliances.
                </p>
                <div className="space-y-4">
                    <div>
                        <h3 className="text-xl font-semibold text-teal-400 mb-2">Our Vision</h3>
                        <p className="text-gray-400">To be the leading one-stop financial services provider, empowering businesses to achieve sustainable growth through financial discipline and strategic planning.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-teal-400 mb-2">Our Mission</h3>
                        <p className="text-gray-400">To deliver transparent, efficient, and technology-driven financial and compliance services, fostering a culture of financial literacy and success for our clients.</p>
                    </div>
                </div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <img src="https://lh3.googleusercontent.com/p/AF1QipPMenvSZJaN-h07KfP2cgZ4wmx1Yp6TjL10dBTT=s1360-w1360-h1020-rw" alt="About Aviyana Finance" className="rounded-lg shadow-2xl shadow-teal-500/20" />
            </div>
        </div>
    </Section>
);

// WHY US SECTION
const WhyUsSection: React.FC = () => (
    <Section id="why-us" className="bg-gray-800">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose <span className="text-teal-400">Aviyana Finance?</span></h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">We combine expertise, technology, and a client-centric approach to deliver unparalleled financial services.</p>
        </div>
        {/* FIX: Render icon components dynamically as they are no longer JSX elements in whyUsData. */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUsData.map((item, index) => {
                const IconComponent = item.icon;
                return (
                    <div key={item.title} className="bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-teal-500/30 transform hover:-translate-y-2 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-teal-500/20 mb-6">
                            <IconComponent className="h-6 w-6 text-teal-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                        <p className="text-gray-400">{item.description}</p>
                    </div>
                );
            })}
        </div>
    </Section>
);

// SERVICES SECTION
const ServicesSection: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'companies' | 'individuals' | 'other'>('companies');

    const renderServiceCards = (services: { title: string; description: string }[]) => (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {services.map((service, index) => (
                <div key={service.title} className="bg-gray-900 p-6 rounded-lg shadow-md hover:shadow-lg hover:shadow-pink-500/20 transform hover:-translate-y-1 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
                    <h4 className="font-bold text-lg text-pink-400">{service.title}</h4>
                    <p className="text-gray-400 mt-2 text-sm">{service.description}</p>
                </div>
            ))}
        </div>
    );

    return (
        <Section id="services" className="bg-gray-900">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-500 to-pink-500">Services</span></h2>
                <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Tailored solutions for every financial need, from incorporation to investment.</p>
            </div>
            <div className="flex justify-center mb-8 border-b border-gray-700">
                <button
                    onClick={() => setActiveTab('companies')}
                    className={`px-6 py-3 text-lg font-medium transition-colors duration-300 ${activeTab === 'companies' ? 'text-pink-400 border-b-2 border-pink-400' : 'text-gray-400 hover:text-white'}`}>
                    For Companies
                </button>
                <button
                    onClick={() => setActiveTab('individuals')}
                    className={`px-6 py-3 text-lg font-medium transition-colors duration-300 ${activeTab === 'individuals' ? 'text-pink-400 border-b-2 border-pink-400' : 'text-gray-400 hover:text-white'}`}>
                    For Individuals
                </button>
                <button
                    onClick={() => setActiveTab('other')}
                    className={`px-6 py-3 text-lg font-medium transition-colors duration-300 ${activeTab === 'other' ? 'text-pink-400 border-b-2 border-pink-400' : 'text-gray-400 hover:text-white'}`}>
                    Other Services
                </button>
            </div>
            <div>
                {activeTab === 'companies' && renderServiceCards(servicesData.companies)}
                {activeTab === 'individuals' && renderServiceCards(servicesData.individuals)}
                {activeTab === 'other' && renderServiceCards(servicesData.other)}
            </div>
        </Section>
    );
};

// MESSAGE CARD COMPONENT
const MessageCard: React.FC<{ person: typeof messagesData[0], delay: number }> = ({ person, delay }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden animate-fade-in-up" style={{ animationDelay: `${delay}s` }}>
            <div className="md:flex">
                <div className="md:flex-shrink-0">
                    <img className="h-48 w-full object-cover md:w-48" src={person.image} alt={person.name} />
                </div>
                <div className="p-8">
                    <div className="uppercase tracking-wide text-sm text-teal-400 font-semibold">{person.title}</div>
                    <p className="block mt-1 text-lg leading-tight font-medium text-white">{person.name}</p>
                    <p className={`mt-4 text-gray-400 ${!isExpanded && 'line-clamp-3'}`}>
                        {person.message}
                    </p>
                    <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 text-teal-400 hover:text-teal-300 font-semibold">
                        {isExpanded ? 'Read Less' : 'Read More'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// MESSAGES SECTION
const MessagesSection: React.FC = () => (
    <Section id="messages" className="bg-gray-800">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Messages from <span className="text-teal-400">Leadership</span></h2>
        </div>
        <div className="space-y-12">
            <MessageCard person={messagesData[0]} delay={0} />
            <MessageCard person={messagesData[1]} delay={0.2} />
        </div>
    </Section>
);

// CLIENTS SECTION
const ClientsSection: React.FC = () => (
    <Section id="clients" className="bg-gray-900">
        <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Our Valued Clients</h2>
            <p className="text-gray-400 mb-10 text-lg">Trusted by Individuals, SMEs & Enterprises</p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
                {clientsData.map((client, index) => (
                    <div key={index} className="flex items-center justify-center p-4 filter grayscale hover:grayscale-0 transition-all duration-300" title={client.name}>
                        <span className="text-2xl font-semibold text-gray-500">{client.name}</span>
                    </div>
                ))}
            </div>
        </div>
    </Section>
);

// TESTIMONIALS SECTION
const TestimonialsSection: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, []);
    
    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
    };
    
    useEffect(() => {
      const interval = setInterval(nextTestimonial, 5000);
      return () => clearInterval(interval);
    }, [nextTestimonial]);

    const { quote, name, company } = testimonialsData[currentIndex];

    return (
        <Section id="testimonials" className="bg-gray-800">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">What Our <span className="text-teal-400">Clients Say</span></h2>
            </div>
            <div className="relative max-w-3xl mx-auto">
                <div className="bg-gray-900 p-8 md:p-12 rounded-xl shadow-lg text-center transition-opacity duration-500 ease-in-out">
                    <p className="text-lg md:text-xl italic text-gray-300">"{quote}"</p>
                    <div className="mt-6">
                        <p className="font-bold text-white text-lg">{name}</p>
                        <p className="text-teal-400">{company}</p>
                    </div>
                </div>
                <button onClick={prevTestimonial} className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 bg-gray-700/50 hover:bg-teal-500/50 p-3 rounded-full transition-colors duration-300">
                    <ChevronLeftIcon className="h-6 w-6 text-white" />
                </button>
                <button onClick={nextTestimonial} className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 bg-gray-700/50 hover:bg-teal-500/50 p-3 rounded-full transition-colors duration-300">
                    <ChevronRightIcon className="h-6 w-6 text-white" />
                </button>
            </div>
        </Section>
    );
};

// ENQUIRY FORM SECTION
const EnquiryFormSection: React.FC = () => {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // 1️⃣ Send notification email to company
      await emailjs.sendForm(
        "service_f9p6rja",       // Service ID
        "template_0mkme44",     // Company Notification template
        form.current,
        "sYfMGQNsvNStOpDKn"     // Public Key
      );

      // 2️⃣ Send auto-reply to user
      await emailjs.sendForm(
        "service_f9p6rja",       // Service ID
        "template_cvdlyqj",     // Auto-Reply template
        form.current,
        "sYfMGQNsvNStOpDKn"     // Public Key
      );

      setSubmitStatus({ type: "success", message: "Your message has been sent successfully!" });
      form.current.reset();
    } catch (error: any) {
      console.error("FAILED...", error.text || error);
      setSubmitStatus({ type: "error", message: "Failed to send message. Please try again later." });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <section id="enquiry" className="bg-gray-900 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          Enquire <span className="text-teal-400">Now</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Have a question or need a custom quote? Fill out the form below and we'll get back to you shortly.
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-lg shadow-lg">
        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="user_name" className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="user_name"
                id="user_name"
                required
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-teal-500 focus:border-teal-500 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="user_email" className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="user_email"
                id="user_email"
                required
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-teal-500 focus:border-teal-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact_number" className="block text-sm font-medium text-gray-300 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="contact_number"
              id="contact_number"
              required
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-teal-500 focus:border-teal-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
              Service of Interest
            </label>
            <select
              name="service"
              id="service"
              required
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-teal-500 focus:border-teal-500 transition-colors"
            >
              <option value="">-- Select a Service --</option>
              {enquiryServices.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
              Message
            </label>
            <textarea
              name="message"
              id="message"
              rows={4}
              required
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-teal-500 focus:border-teal-500 transition-colors"
            ></textarea>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-md shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform transition duration-300"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>

        {submitStatus && (
          <div
            className={`mt-4 text-center p-3 rounded-md text-sm ${
              submitStatus.type === "success"
                ? "bg-green-500/20 text-green-300"
                : "bg-red-500/20 text-red-300"
            }`}
          >
            {submitStatus.message}
          </div>
        )}
      </div>
    </section>
  );
};

// CONTACT US SECTION
const ContactUsSection: React.FC = () => {
    return (
        <Section id="contact" className="bg-gray-800">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">
                    Contact <span className="text-teal-400">Us</span>
                </h2>
                <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                    We're here to help. Reach out to us through any of the following channels.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="space-y-8">
                    <div className="flex items-start space-x-4">
                        <MapPinIcon className="h-8 w-8 text-teal-400 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-semibold text-white">Our Address</h3>
                            <p className="text-gray-400">
                                Aviyana House-609, Parth Solitaire Commercial Complex, Plot No-2, Sector-9E, Next to D-Mart, Opposite Dominos, Above ICICI Bank, Roadpali Road, Kalamboli, Navi Mumbai, Maharashtra
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <PhoneIcon className="h-7 w-7 text-teal-400 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-semibold text-white">Phone</h3>
                            <p className="text-gray-400">+91 9324190698, 9004857376</p>
                            <p className="text-gray-400">8779101817, 8779102007</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <MailIcon className="h-7 w-7 text-teal-400 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-semibold text-white">Email & Website</h3>
                            <a href="http://www.aviyanaventures.com/contact.html" target="_blank"  className="block text-teal-400 hover:text-teal-300 transition-colors underline">
                                connect@aviyanaventures.com
                            </a>
                             <a href="http://www.aviyanahrsolutions.com" target="_blank" rel="noopener noreferrer" className="block text-teal-400 hover:text-teal-300 transition-colors underline mt-1">
                                www.aviyanahrsolutions.com
                            </a>
                        </div>
                    </div>
                </div>

                <div className="rounded-lg overflow-hidden shadow-lg">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.583348128637!2d73.0945803148512!3d19.03803098711003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3c5b5555555%3A0x1b52f6f2f2f2f2f2!2sParth%20Solitaire!5e0!3m2!1sen!2sin!4v1620054763172!5m2!1sen!2sin"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        title="Aviyana Ventures Map Location"
                    ></iframe>
                </div>
            </div>
        </Section>
    );
};

// FOOTER COMPONENT
const Footer: React.FC = () => {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Left: Company logo and tagline */}
                    <div className="lg:col-span-2 space-y-4">
                        <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="flex items-center space-x-3">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk-zxO9LYRUAaVwjZ2jQQuZmUXyk9mIIzMWw&s" alt="Aviyana Finance Logo" className="h-12 w-auto" />
                            <span className="text-2xl font-bold text-white">Aviyana Finance</span>
                        </a>
                        <p className="text-sm max-w-md">“Empowering Growth. Enabling Financial Freedom.”</p>
                        <p className="text-sm font-semibold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
                            © Developed by Aviyana Media
                        </p>
                    </div>

                    {/* Middle: Quick links */}
                    <div>
                        <h3 className="text-base font-semibold text-white mb-4 tracking-wider uppercase">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            {navLinks.map(link => (
                                <li key={link.id}>
                                    <a href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }} className="hover:text-teal-400 transition-colors duration-300 whitespace-nowrap">{link.title}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right: Contact details */}
                    <div>
                        <h3 className="text-base font-semibold text-white mb-4 tracking-wider uppercase">Contact Us</h3>
                        <address className="space-y-4 not-italic text-sm">
                            <div className="flex items-start">
                                <MapPinIcon className="h-5 w-5 text-teal-400 mt-0.5 mr-3 flex-shrink-0" />
                                <span>Aviyana House-609, Parth Solitaire Commercial Complex, Plot No-2, Sector-9E, Kalamboli, Navi Mumbai</span>
                            </div>
                            <div className="flex items-start">
                                <PhoneIcon className="h-5 w-5 text-teal-400 mt-0.5 mr-3 flex-shrink-0" />
                                <span>+91 9324190698</span>
                            </div>
                            <div className="flex items-start">
                                <MailIcon className="h-5 w-5 text-teal-400 mt-0.5 mr-3 flex-shrink-0" />
                                <a href="http://www.aviyanaventures.com/contact.html" target="_blank" className="text-teal-400 hover:text-teal-300 transition-colors duration-300 underline">connect@aviyanaventures.com</a>
                            </div>
                        </address>
                    </div>
                </div>
            </div>

            {/* Bottom bar: Copyright and Social Icons */}
            <div className="bg-black/20 border-t border-gray-800 py-6">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-center sm:text-left text-xs text-gray-500">
                        © 2025 Aviyana Finance, a division of Aviyana Ventures Pvt. Ltd. All Rights Reserved.
                    </p>
                    <div className="flex space-x-6">
                        <a href="https://www.linkedin.com/in/aviyana-finance-108307388/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 group">
                            <LinkedInIcon className="h-5 w-5 transition-all duration-300 group-hover:scale-125 group-hover:text-teal-400" />
                        </a>
                        <a href="https://www.instagram.com/aviyanafinance/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 group">
                             <InstagramIcon className="h-5 w-5 transition-all duration-300 group-hover:scale-125 group-hover:text-pink-500" />
                        </a>
                        <a href="https://www.facebook.com/share/1CavCxbe7d/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 group">
                            <FacebookIcon className="h-5 w-5 transition-all duration-300 group-hover:scale-125 group-hover:text-blue-500" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};


// FLOATING CTA
const FloatingCTA: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = useCallback(() => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    }, []);

    const scrollToEnquiry = () => {
        document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, [toggleVisibility]);

    return (
        <button
            onClick={scrollToEnquiry}
            className={`fixed bottom-8 right-8 bg-gradient-to-r from-teal-500 to-blue-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transform transition-all duration-300 z-30 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            aria-label="Enquire Now"
            title="Enquire Now"
        >
            <MailIcon className="h-6 w-6" />
        </button>
    );
};

// MAIN APP COMPONENT
export default function App() {
  return (
    <div className="bg-gray-900">
      <ProgressBar />
      <Header />
      <main>
        <HeroSection />
        <AboutUsSection />
        <WhyUsSection />
        <ServicesSection />
        <MessagesSection />
        <ClientsSection />
        <TestimonialsSection />
        <EnquiryFormSection />
        <ContactUsSection />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
