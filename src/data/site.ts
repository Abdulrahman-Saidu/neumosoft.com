// What Google and shared links show.
export const site = {
  title: 'Neumosoft | Software Development Company in Kaduna, Nigeria',
  description: 'Software development company in Kaduna, Nigeria. We build websites, mobile apps, business systems and AI agents for SMEs, companies and organisations.',
};

// Our own listing on Google Maps.
const place = encodeURIComponent('Neumosoft, Constitution Road, Kaduna');

export const contact = {
  email: 'contact.neumosoft@gmail.com',
  phone: '+234 702 579 9968',
  tel: 'tel:+2347025799968',
  whatsapp: 'https://wa.me/2347025799968',
  address: ['2nd Floor, No. 4 Hafsat Plaza', 'Constitution Road, Kaduna', 'Kaduna State, Nigeria'],
  hours: 'Monday to Friday, 09:00 to 18:00',
  map: `https://www.google.com/maps/search/?api=1&query=${place}`,
  mapEmbed: `https://www.google.com/maps?q=${place}&z=17&hl=en&output=embed`,
  linkedin: 'https://www.linkedin.com/in/neumosoft-technologies-275474374',
  instagram: 'https://www.instagram.com/neumo.soft',
  // Messages arrive at the email set for this form in Formspree.
  form: 'https://formspree.io/f/xoewrjqe',
};

// Everything lives on one page; these are its sections.
export const nav = [
  { label: 'Services', id: 'services' },
  { label: 'Products', id: 'products' },
  { label: 'Company', id: 'company' },
  { label: 'Contact', id: 'contact' },
];

// Order matters: it is the order of the tiles in the logo. "search" is what people type into Google; only search engines see it.
export const services = [
  {
    id: 'web',
    color: 'cyan',
    name: 'Websites and web apps',
    search: 'Website and web app development',
    line: 'Fast, clear and easy to use on any phone or computer.',
    items: ['Company websites', 'customer portals', 'booking systems', 'online platforms'],
  },
  {
    id: 'mobile',
    color: 'blue',
    name: 'Mobile apps',
    search: 'Mobile app development',
    line: 'Android and iPhone apps for your customers or your staff.',
    items: ['Android', 'iOS', 'customer apps', 'staff apps'],
  },
  {
    id: 'systems',
    color: 'violet',
    name: 'Business systems',
    search: 'Business management software',
    line: 'Sales, stock, staff and records in one place, ready whenever you need them.',
    items: ['Inventory and sales', 'HR', 'school and records management', 'reporting dashboards'],
  },
  {
    id: 'agents',
    color: 'pink',
    name: 'Agents and automation',
    search: 'AI agents and business automation',
    line: 'AI agents that answer customers, process orders and send reports, even when you are away.',
    items: ['AI agents', 'automatic reports', 'payments and SMS', 'links between your tools'],
  },
];

export const steps = [
  { name: 'Understand', body: 'We meet your team and learn how the work is done today.' },
  { name: 'Design', body: 'You see every screen and approve it before we build.' },
  { name: 'Build', body: 'You try working software early and tell us what to change.' },
  { name: 'Support', body: 'After launch, we look after performance, security and new features.' },
];

export const products = [
  { name: 'Fintech', note: 'In development', color: 'cyan' },
  { name: 'EdTech', note: 'In development', color: 'violet' },
  { name: 'Agents and automation', note: 'Available as a service', color: 'pink' },
];

export const partners = [{ name: 'Africa’s Talking', url: 'https://africastalking.com' }];

export const principles = [
  { name: 'We fix the real problem.', body: 'We find what is causing it, then build the solution around that.' },
  { name: 'You see progress early.', body: 'You get a working version first, then we improve it with you.' },
  { name: 'You talk to the engineers.', body: 'The people in your meetings are the people writing your software.' },
  { name: 'We give you honest advice.', body: 'If a plan or a deadline will not work, we tell you before you pay for it.' },
];

export const team = [
  { name: 'Abdulrahman Saidu', role: 'CEO & Co-Founder' },
  { name: 'Musa Zubairu', role: 'CTO & Co-Founder' },
  { name: 'Muhammad Muhammad Nuraddeen', role: 'COO' },
  { name: 'Ibrahim Usman', role: 'CFO' },
  { name: 'Sanusi Abdulkadir', role: 'Software Engineer' },
];
