import {
  TrendingUp,
  Shield,
  BarChart3,
  FileText,
  Handshake,
  Target,
  Search,
  Presentation,
  Settings,
  CheckCircle2,
  Building2,
  RefreshCw,
  Landmark,
} from "lucide-react";

export interface ServiceProcess {
  icon: typeof TrendingUp;
  title: string;
  description: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: typeof TrendingUp;
  heroImage: string;
  benefits?: string[];
  process: ServiceProcess[];
  categories?: {
    icon: typeof TrendingUp;
    title: string;
    description: string;
  }[];
}

export const services: ServiceDetail[] = [
  {
    slug: "corporate-finance-advisory",
    title: "Corporate Finance Advisory",
    shortTitle: "Finance Advisory",
    description:
      "Strategic financial advisory to help mid-market companies access optimal financing structures — from debt raising to refinancing and restructuring.",
    longDescription:
      "As you look to grow your business, understanding the financing options available is vital for achieving your strategic objectives. With the optimal financing structure, you can invest in key priorities using the most efficient and cost-effective capital. We offer assistance to mid-market players in structured finance including project finance, working capital, offshore finance, acquisition finance, trade finance, invoice factoring, and external commercial borrowings (ECBs). Our expertise spans raising debt financing from both domestic and international financial institutions. Our close relationships with various institutions enable you to get the most competitive rates and optimal structure.",
    icon: TrendingUp,
    heroImage: "https://accratings.com/wp-content/uploads/2021/02/credot-rating-advisory.jpg",
    process: [
      {
        icon: Search,
        title: "Analysis",
        description:
          "Thorough analysis of your company — financial health, business operations, industry position, and growth trajectory.",
      },
      {
        icon: BarChart3,
        title: "Funding Assessment",
        description:
          "Assessing the type and value of facilities required to meet your strategic objectives.",
      },
      {
        icon: Presentation,
        title: "Presentation & Negotiation",
        description:
          "Discussion of proposals with financial institutions to secure the best possible terms.",
      },
      {
        icon: Target,
        title: "Optimal Terms",
        description:
          "Negotiating and securing the optimal terms, rates, and structure for your funding.",
      },
      {
        icon: Settings,
        title: "Process Management",
        description:
          "Managing the entire process from initial discussion to disbursement of facilities.",
      },
    ],
    categories: [
      {
        icon: Landmark,
        title: "Fresh / New Debt",
        description:
          "Raising new debt for capital expenditure or working capital, and facilitating transition to multiple or consortium banking arrangements.",
      },
      {
        icon: RefreshCw,
        title: "Restructuring & Renegotiation",
        description:
          "Covenant waiver negotiations, trading downturns, credit rating downgrades, facility extensions, amendments, and debt buy-backs.",
      },
      {
        icon: Building2,
        title: "Refinancing",
        description:
          "Maturing debt facilities, exploring new debt markets, syndicated borrowings, asset-based financing, and off-balance sheet solutions.",
      },
    ],
  },
  {
    slug: "credit-rating-advisory",
    title: "Credit Rating Advisory",
    shortTitle: "Rating Advisory",
    description:
      "Comprehensive credit rating consulting to secure and maintain optimal ratings — reducing borrowing costs and enhancing corporate credibility.",
    longDescription:
      "In today's economic landscape, maintaining a healthy credit rating is essential. It directly impacts both the cost of borrowing and the availability of finance — two factors with significant influence on profitability and business operations. We understand the significance of credit rating and provide comprehensive consulting services to secure and maintain the best credit ratings for our corporate clients, thereby optimizing the cost of funding. With our thorough understanding of credit rating processes, we deliver complete solutions to every credit rating need.",
    icon: Shield,
    heroImage: "https://accratings.com/wp-content/uploads/2021/02/shadow-rating.jpg",
    benefits: [
      "Lower interest rates on borrowings",
      "Timely availability of funds at favourable terms",
      "Enhanced corporate image among lenders, investors, and customers",
      "Improved market valuation and stronger investor attention",
    ],
    process: [
      {
        icon: Search,
        title: "Analysis",
        description:
          "Thorough analysis of your company — financials, business operations, industry environment, and competitive positioning.",
      },
      {
        icon: BarChart3,
        title: "Shadow Rating",
        description:
          "Mock rating exercise conducted by our experts to arrive at an expected rating and identify areas for improvement.",
      },
      {
        icon: Presentation,
        title: "Presentation & Negotiation",
        description:
          "Discussion of expected rating with management and finalisation of the most suitable Rating Agency.",
      },
      {
        icon: Settings,
        title: "Process Management",
        description:
          "Managing the entire rating process from mandate to outcome — ensuring seamless execution.",
      },
      {
        icon: CheckCircle2,
        title: "Procurement",
        description:
          "Securing the desired credit ratings and establishing a framework for ongoing rating improvement.",
      },
    ],
  },
];

export const whyAccPoints = [
  {
    icon: FileText,
    title: "Vast Experience",
    description:
      "Our experts have extensive experience working with credit rating agencies and financial institutions, with deep understanding of credit assessment processes.",
  },
  {
    icon: Shield,
    title: "Complete Responsibility",
    description:
      "We take full ownership of every assignment, assisting clients at every stage of the credit assessment process to achieve desired results.",
  },
  {
    icon: Search,
    title: "Analysis-Based Approach",
    description:
      "We conduct shadow rating exercises to understand your credit standing before taking on any assignment — ensuring we can deliver measurable outcomes.",
  },
  {
    icon: Presentation,
    title: "Detailed Presentations",
    description:
      "We prepare comprehensive presentations highlighting your strengths in formats optimised for rating agencies and financial institutions.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We recognise that credit rating is an ongoing process. We conduct periodic reviews and suggest measures to continually strengthen your financial profile.",
  },
  {
    icon: Target,
    title: "Sustainable Solutions",
    description:
      "We go the extra mile to provide concrete, sustainable credit rating and corporate finance solutions tailored to each client's unique needs.",
  },
];

export const processSteps = [
  {
    icon: Search,
    title: "Understanding & Analysis",
    description:
      "We undertake a detailed analysis of your company to arrive at a tentative credit rating.",
  },
  {
    icon: Target,
    title: "Rating Agency Selection",
    description:
      "Identification of the optimal rating agency and development of an appropriate rating plan.",
  },
  {
    icon: Presentation,
    title: "Presenting Your Case",
    description:
      "We present a compelling case to the rating agency covering all critical parameters in the credit rating process.",
  },
];
