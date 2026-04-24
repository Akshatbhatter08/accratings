export const siteConfig = {
  name: "ACC Rating & Credit Advisors",
  shortName: "ACC Ratings",
  description:
    "Premier credit rating advisory firm delivering customized solutions across industries since 2013. Expert guidance for corporate credit ratings and financial advisory.",
  url: "https://accratings.com",
  logo: "https://accratings.com/wp-content/uploads/2022/05/ACC-Ratings_-Logo.png",

  contact: {
    phone: "+91 98795 87850",
    phoneHref: "tel:+919879587850",
    email: "info@accratings.com",
    emailHref: "mailto:info@accratings.com",
    address:
      "1001/B, Synergy Tower, Corporate Road, Nr. Vodafone House, Prahaladnagar, Ahmedabad 380015, Gujarat, India",
    hours: "Mon – Fri: 10:00 AM – 7:00 PM",
  },

  social: {
    linkedin: "https://www.linkedin.com/company/7934119/",
    facebook: "https://www.facebook.com/AmrutRatingExperts/",
    twitter: "#",
  },

  stats: [
    { value: "10+", label: "Years of Excellence" },
    { value: "250+", label: "Corporates Served" },
    { value: "₹6500Cr+", label: "Diverse Portfolio" },
    { value: "15+", label: "Cities Across India" },
  ],

  clients: [
    { name: "Rushil Decor Limited", logo: "https://accratings.com/wp-content/uploads/2021/01/Rushil-Decor-Limited.png" },
    { name: "Veer Plastics Pvt. Ltd.", logo: "https://accratings.com/wp-content/uploads/2021/01/Veer-Plastics-Pvt.-Ltd..png" },
    { name: "Vulcan Industrial Engg.", logo: "https://accratings.com/wp-content/uploads/2021/01/Vulcan-Industrial-Engg.-Co.-Pvt.-Ltd..png" },
    { name: "Gokul Refoils & Solvent Ltd.", logo: "https://accratings.com/wp-content/uploads/2021/01/Gokul.png" },
    { name: "Kintech Synergy Pvt. Ltd.", logo: "https://accratings.com/wp-content/uploads/2021/01/Kintech-Synergy-Pvt.-Ltd..png" },
  ],

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "Corporate Finance Advisory", href: "/services/corporate-finance-advisory" },
        { label: "Credit Rating Advisory", href: "/services/credit-rating-advisory" },
      ],
    },
    { label: "Why ACC", href: "/why-acc" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};
