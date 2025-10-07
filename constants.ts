import React from 'react';
import { BriefcaseIcon, CheckCircleIcon, LightBulbIcon, ShieldCheckIcon, UserGroupIcon, UsersIcon } from './components/Icons';

export const navLinks = [
    { id: 'home', title: 'Home' },
    { id: 'about', title: 'About Us' },
    { id: 'why-us', title: 'Why Us' },
    { id: 'services', title: 'Services' },
    { id: 'messages', title: 'Messages' },
    { id: 'clients', title: 'Clients' },
    { id: 'testimonials', title: 'Testimonials' },
    { id: 'enquiry', title: 'Enquire Now' },
    { id: 'contact', title: 'Contact' }
];

export const enquiryServices = [
    'Company Formation',
    'GST & Tax Filing',
    'Payroll Management',
    'Legal & Secretarial',
    'Funding Assistance',
    'IPR Services',
    'Income Tax Return (ITR) Filing',
    'Investment Planning',
    'Insurance Advisory',
    'Capital Gains Advisory',
    'Retirement Planning',
    'Will & Estate Planning',
    'CA/CS Support Services',
    'Business Advisory',
    'Digital Signature (DSC)',
    'NGO & Trust Formation',
    'FSSAI & Other Licenses',
    'Startup India Registration',
    'Other'
];

// FIX: Storing component references instead of JSX elements to avoid issues with JSX in a .ts file.
export const whyUsData = [
    {
        icon: BriefcaseIcon,
        title: 'Comprehensive Financial Planning',
        description: 'Holistic strategies covering everything from tax planning to investment advisory for sustainable growth.'
    },
    {
        icon: ShieldCheckIcon,
        title: 'Guaranteed Compliance',
        description: 'Stay ahead of regulations with our expert handling of all statutory and legal compliances.'
    },
    {
        icon: UserGroupIcon,
        title: 'SME/MSME Focused Support',
        description: 'Specialized services designed to address the unique challenges and opportunities for small and medium enterprises.'
    },
    {
        icon: LightBulbIcon,
        title: 'Training & Certification',
        description: 'Empowering your team with financial literacy and professional certifications to enhance in-house capabilities.'
    },
    {
        icon: CheckCircleIcon,
        title: 'Transparent Pricing',
        description: 'Clear, upfront pricing with no hidden fees, ensuring you get the best value for our expert services.'
    },
    {
        icon: UsersIcon,
        title: 'Expert Team',
        description: 'A dedicated team of CAs, CSs, and legal experts committed to your financial success.'
    }
];

export const servicesData = {
    companies: [
        { title: 'Company Formation', description: 'Seamless incorporation services for all types of business entities.' },
        { title: 'GST & Tax Filing', description: 'Complete management of GST registration, filing, and tax compliance.' },
        { title: 'Payroll Management', description: 'Efficient and accurate payroll processing and compliance services.' },
        { title: 'Legal & Secretarial', description: 'Comprehensive support for corporate governance and legal documentation.' },
        { title: 'Funding Assistance', description: 'Expert guidance on securing debt, equity, and government funding.' },
        { title: 'IPR Services', description: 'Protection of your intellectual property through trademarks, patents, and copyrights.' },
    ],
    individuals: [
        { title: 'Income Tax Return (ITR) Filing', description: 'Hassle-free ITR filing for salaried individuals, freelancers, and professionals.' },
        { title: 'Investment Planning', description: 'Personalized investment strategies for wealth creation and financial goals.' },
        { title: 'Insurance Advisory', description: 'Guidance on selecting the right life, health, and general insurance policies.' },
        { title: 'Capital Gains Advisory', description: 'Expert advice on managing and minimizing taxes on property and stock market gains.' },
        { title: 'Retirement Planning', description: 'Building a robust financial plan to ensure a secure and comfortable retirement.' },
        { title: 'Will & Estate Planning', description: 'Assistance in drafting wills and planning for efficient transfer of assets.' },
    ],
    other: [
        { title: 'CA/CS Support Services', description: 'Outsourced support for practicing professionals and firms.' },
        { title: 'Business Advisory', description: 'Strategic advice on business structuring, expansion, and performance improvement.' },
        { title: 'Digital Signature (DSC)', description: 'Quick and easy issuance of Digital Signature Certificates for various needs.' },
        { title: 'NGO & Trust Formation', description: 'Complete assistance in registering and managing non-profit organizations.' },
        { title: 'FSSAI & Other Licenses', description: 'Facilitating various business licenses required for smooth operations.' },
        { title: 'Startup India Registration', description: 'Helping startups avail benefits under the Startup India scheme.' },
    ]
};

export const messagesData = [
    {
        name: 'Dr. Ravindra Pratap Gupta',
        title: 'CEO Speak',
        image: 'https://lh3.googleusercontent.com/p/AF1QipOhSRbydne27QPYBqQByrui87Hp--C5REIGU68u=s1360-w1360-h1020-rw',
        message: 'At Aviyana Finance, our core philosophy is built on the pillars of trust, transparency, and technology. We understand that in today\'s dynamic economic landscape, navigating financial complexities can be daunting. Our mission is to simplify this journey for you. We are not just service providers; we are your partners in growth, dedicated to ensuring your financial stability and success. We continuously innovate to bring you solutions that are not only compliant but also strategically advantageous. Your success is our ultimate benchmark.'
    },
    {
        name: 'Dr. Dhirendra Gautam',
        title: 'CSO Speak',
        image: 'https://yt3.googleusercontent.com/ytc/AIdro_khUsxVWzgwOUqFDng1Gb9UZYcldEhL8Qxi1MNxo8bXj5Q=s900-c-k-c0x00ffffff-no-rj',
        message: 'Strategy in finance is about foresight and precision. At Aviyana, we focus on creating robust financial frameworks that support your long-term vision. We believe in proactive compliance, not reactive fixes. Our team works diligently to anticipate regulatory changes and adapt your financial strategies accordingly, minimizing risks and maximizing opportunities. We are committed to empowering our clients with the knowledge and tools they need to make informed decisions, ensuring that every financial move is a step towards a more prosperous future.'
    }
];

export const clientsData = [
    { name: 'Change Networks', logo: '' },
    { name: 'Zynara Healthcare', logo: '' },
    { name: 'Innovate Tech', logo: '' },
    { name: 'GreenLeaf Organics', logo: '' },
    { name: 'Quantum Solutions', logo: '' },
];

export const testimonialsData = [
    {
        quote: "Aviyana Finance has been instrumental in streamlining our financial operations. Their proactive approach to compliance and expert advice on tax planning has saved us significant time and money. Highly recommended!",
        name: 'Aarav Sharma',
        company: 'CEO, Innovate Tech'
    },
    {
        quote: "The team at Aviyana is incredibly knowledgeable and responsive. They handled our company formation process flawlessly and continue to provide excellent support for our GST and payroll needs.",
        name: 'Priya Mehta',
        company: 'Founder, GreenLeaf Organics'
    },
    {
        quote: "As an individual, managing investments and taxes was always a challenge. Aviyana Finance provided me with a clear, personalized plan that has given me financial clarity and peace of mind.",
        name: 'Rohan Verma',
        company: 'Freelance Consultant'
    }
];