// Text copied as-is from the current infrastrategypartners.com, including its wording.
export const site = {
  name: "Infrastructure Strategy Partners",
  footerName: "Instra Strategy Partners",
  phoneDisplay: "+88 01917 251966",
  whatsapp: "https://wa.me/+8801917251966",
  email: "hello@infrastrategypartners.com",
  logo: "2024/11/Header-Logo-2.png",
  favicon: "2024/11/Favicon-300x300.png",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Services", href: "/services/" },
  { label: "Our Work", href: "#", children: [
    { label: "Client Success Stories", href: "/client-success-stories/" },
    { label: "Testimonials", href: "/testimonials/" },
  ] },
  { label: "Insights & Resources", href: "#", children: [
    { label: "Blog", href: "#" },
    { label: "News & Events", href: "#" },
  ] },
  { label: "Contact Us", href: "/contact-us/" },
];

// Background photos the client sent (Jan 2027), kept in public/images/.
export const backgrounds = {
  heroSlides: ["/images/hero-1.jpg", "/images/hero-2.jpg", "/images/hero-3.jpg"] as string[],
  ourServices: "/images/our-services.jpg",
  quote: "/images/footer-strip.jpg",
  servicesHero: "/images/services-banner.jpg",
  contactHero: "/images/contact-banner.jpg",
};

export type IconName =
  | "feasibility" | "financial" | "ppp" | "engineering" | "unsolicited" | "financing" | "capacity" | "evaluation";

export const competencies: { title: string; text: string; icon: IconName }[] = [
  { title: "Feasibility Studies", icon: "feasibility", text: "Comprehensive assessments that evaluate project viability and economic impact, ensuring optimal decision-making." },
  { title: "Financial Management Services", icon: "financial", text: "Customized financial solutions that enhance project value, efficiency, and fiscal stability." },
  { title: "PPP Transaction Advisory", icon: "ppp", text: "Strategic advisory services that facilitate successful public-private partnership negotiations and agreements." },
  { title: "Independent Engineering Services", icon: "engineering", text: "Objective engineering assessments that ensure technical accuracy, project compliance, and efficiency." },
  { title: "Unsolicited Proposals", icon: "unsolicited", text: "Creative and practical infrastructure solutions that proactively address pressing needs." },
  { title: "Project Financing", icon: "financing", text: "Structured solutions to secure sustainable funding for long-term project success." },
  { title: "Capacity Building Programs", icon: "capacity", text: "Tailored training initiatives that strengthen capabilities across the project lifecycle." },
  { title: "Project Evaluation", icon: "evaluation", text: "Rigorous evaluations that confirm project alignment with objectives and regulatory standards, ensuring lasting impact." },
];

export const services: { title: [string, string]; text: string; icon: IconName }[] = [
  { title: ["Feasibility", "Studies"], icon: "feasibility", text: "Our feasibility studies provide the critical insights needed to assess project viability, potential impact, and sustainability. By analyzing economic, technical, and environmental aspects, we help our clients make informed decisions that lay the foundation for successful infrastructure development." },
  { title: ["Financial Management", "Services"], icon: "financial", text: "Our financial management services are tailored to enhance project value by optimizing funding and financial oversight. We create detailed financial strategies that ensure projects are sustainable, transparent, and resilient against market changes." },
  { title: ["PPP Transaction", "Advisory"], icon: "ppp", text: "With deep experience in public-private partnerships, our advisory services guide clients through complex PPP processes, helping secure mutually beneficial agreements that align with both public interests and private objectives." },
  { title: ["Independent Engineering", "Services"], icon: "engineering", text: "Our independent engineering assessments provide clients with objective, expert validation of technical design, construction standards, and regulatory compliance, fostering trust and reducing project risk." },
  { title: ["Unsolicited", "Proposals"], icon: "unsolicited", text: "We bring forward innovative unsolicited proposals, addressing infrastructure needs with creativity and strategic insight. Our proposals are meticulously crafted to provide value while aligning with government standards and requirements." },
  { title: ["Project", "Financing"], icon: "financing", text: "Our financing services secure the necessary resources for project success. We facilitate access to funding sources, structure financing deals, and provide ongoing financial oversight for projects, ensuring long-term financial health." },
  { title: ["Capacity Building", "Programs"], icon: "capacity", text: "Our capacity-building programs equip key stakeholders with essential skills to navigate infrastructure projects successfully. From initial training to advanced project management, we foster skills that drive impactful, sustainable development." },
  { title: ["Project", "Evaluation"], icon: "evaluation", text: "Our evaluation services offer a comprehensive view of project outcomes, assessing effectiveness, goal alignment, and regulatory compliance. We ensure that projects not only meet but exceed expectations in delivering value." },
];

export const heroSlides = [
  { title: "Welcome to Infrastructure Strategy Partners", text: "Where we drive sustainable infrastructure solutions that build communities, foster growth, and improve lives globally." },
  { title: "With Expertise Spanning PPP Advisory, Financial Management, Feasibility Studies, and Project Evaluation", text: "we partner with our clients to tackle complex infrastructure challenges and deliver impactful results." },
  { title: "Explore Our Comprehensive Services", text: "Discover how we support infrastructure innovation, resilience, and sustainability worldwide." },
];

export const homeTestimonials = [
  { name: "Kimora Davila", title: "Best Company", image: "2024/11/Mask-Group-3.png", text: "Eat imagine you chiefly few end ferrars compass. Be visitor females am ferrars inquiry. Latter law remark two lively thrown. Spot set they know rest its. Raptures law diverted believed jennings consider children the see. Had invited beloved carried the colonel. Occasional principles discretion it as he unpleasing." },
  { name: "Ashleigh Davila", title: "Right Choice", image: "2024/11/Mask-Group-1.png", text: "Do so written as raising parlors spirits mr elderly. Made late in of high left hold. Carried females of up highest calling. Limits marked led silent dining her she far. Sir but elegance marriage dwelling likewise position old pleasure men. Dissimilar themselves simplicity no of contrasted as. Delay great day hours." },
];

export const counters = [
  { label: "PPP Advisory", value: 0 },
  { label: "Project Financed", value: 0 },
  { label: "Feasibility Studies", value: 0 },
];

export const team = [
  { name: "M Murshed Haider", role: "Managing Partner", image: "2024/11/1-1.png", bio: [
    "Over 20 years of extensive experience in public-private partnerships, infrastructure project procurement, project management, project financing, and corporate training.",
    "Worked as a Consultant on multiple infrastructure projects funded by the Asian Development Bank (ADB), World Bank, IsDB, and the Asian Infrastructure Investment Bank (AIIB).",
    "Recognized for professional commitment with a prestigious fellowship in 2022, holding a Master’s Certificate in Sustainable Development and Financing from the Schulich School of Business and a Master’s in Professional Accounting from the University of Canberra, Australia.",
  ] },
  { name: "Barrister Abdullah Al Mahmud", role: "Partner", image: "2024/11/2-1.png", bio: [
    "Over 15 years of extensive experience in handling legal aspects of public-private partnerships, procurement documents, policies and legal documentation.",
    "Have extensive knowledge and expertise in multiple sectors including power and energy, transport, health, civil accommodation, water and waste management.",
    "Member, Honourable Society of Lincoln’s Inn and member, Bangladesh Supreme Court Bar Association.",
    "Affiliate, ACCA (Association of Chartered Certified Accountants)",
  ] },
  { name: "A. M. Al-Amin", role: "Partner", image: "2024/11/3-1.png", bio: [
    "Over 12 years of extensive hands-on experience in public-private partnerships, infrastructure project procurement, project management, project financing, and corporate training.",
    "Have core expertise and confidence in project procurement as well as project management for complex multinational projects. Well trained in maintaining sponsor-investor-contractor-consultant-lender multi-modal relationship.",
    "Have extensive knowledge and expertise in multiple sectors including power and energy, transport (roads, bridges, sea port & airport), health, civil accommodation, water and waste management.",
  ] },
];

export const successPhotos = [
  "2025/02/person1-marketing-agency.jpg",
  "2025/02/person2-marketing-agency.jpg",
  "2025/02/About-3_1.jpg",
  "2025/02/person4-marketing-agency.jpg",
];

export const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

export const testimonialsPage = [
  { name: "Bridget Faulkner", role: "Student", image: "2025/02/ISP-WEB.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Lorem ipsum dolor sit amet" },
  { name: "Elaina Hayward", role: "Student", image: "2025/02/ISP-WEB.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Lorem ipsum dolor sit amet" },
];
