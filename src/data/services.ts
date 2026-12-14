/**
 * Services: one shared source for the /services list and the /services/[slug]
 * detail template. Field names are chosen to map 1:1 onto a future Payload
 * `services` collection (arrays → Payload array fields), so swapping this file
 * for a CMS fetcher later only touches the page files.
 *
 * Service list = Ativa's live-site menus (SEO, Services, E-Commerce).
 * `legacyUrl` = the old WordPress URL, kept so 301 redirects can be added at launch.
 *
 * ⚠ `stats` numbers are PLACEHOLDERS (except the 4.8 Google rating, which is on
 * the live site). Replace with real figures before going live.
 * Images are still template (Framer) images until Ativa's own are uploaded.
 */
export type ServiceFact = { label: string; value: string };
export type ServiceFeature = { title: string; desc: string };
export type ServiceStat = { end: number; start?: number; prefix?: string; suffix?: string; label: string };
export type ServiceStep = { title: string; desc: string };
export type ServiceFaq = { q: string; a: string };

export type ServiceCategory = "SEO" | "Marketing" | "Development" | "E-Commerce";

export type Service = {
  slug: string;
  num: string;
  category: ServiceCategory;
  title: string;
  /** Pills on the list card and detail hero. */
  tags: string[];
  /** Framer image id (swap for Payload media URL later). */
  image: string;
  /** Short line for the list card. */
  desc: string;
  /** One-line hero statement on the detail page. */
  tagline: string;
  facts: ServiceFact[];
  overview: { lead: string; body: string };
  features: ServiceFeature[];
  stats: ServiceStat[];
  process: ServiceStep[];
  tools: string[];
  faqs: ServiceFaq[];
  legacyUrl?: string;
};

/** Order the category groups appear in on /services. */
export const SERVICE_CATEGORIES: { key: ServiceCategory; caption: string }[] = [
  { key: "SEO", caption: "Search Engine Optimization" },
  { key: "Marketing", caption: "Paid & Social Marketing" },
  { key: "Development", caption: "Design & Development" },
  { key: "E-Commerce", caption: "Marketplace & E-Commerce" },
];

const GOOGLE_RATING: ServiceStat = { end: 4, suffix: ".8", label: "Google rating" };

const SEO_PROCESS: ServiceStep[] = [
  { title: "SEO Audit", desc: "A full technical, content and backlink audit to see exactly where you stand and what is holding you back." },
  { title: "Keyword & Competitor Research", desc: "We find the searches your buyers actually make and the gaps your competitors leave open." },
  { title: "On-Page, Technical & Content", desc: "We fix the site, optimise every key page and publish content built to rank and convert." },
  { title: "Link Building & Reporting", desc: "Quality backlinks every month, with a clear report on rankings, traffic and leads." },
];

const MARKETING_PROCESS: ServiceStep[] = [
  { title: "Audit & Goals", desc: "We review your current accounts, audience and numbers, then agree on targets that matter to revenue." },
  { title: "Strategy & Setup", desc: "Campaign structure, audiences, tracking and creative plan, set up properly from day one." },
  { title: "Launch & Manage", desc: "Campaigns go live and are actively managed every week, not set and forgotten." },
  { title: "Optimise & Report", desc: "Continuous testing to lower costs and grow results, with transparent monthly reporting." },
];

const BUILD_PROCESS: ServiceStep[] = [
  { title: "Discovery & Planning", desc: "We understand your business, users and goals, then map the pages, features and timeline." },
  { title: "UI/UX Design", desc: "Wireframes and polished designs you review and approve before any code is written." },
  { title: "Development & Testing", desc: "Clean, fast, responsive build, tested across devices, browsers and real-world scenarios." },
  { title: "Launch & Support", desc: "Smooth go-live, training for your team and ongoing support whenever you need it." },
];

const MARKETPLACE_PROCESS: ServiceStep[] = [
  { title: "Account Audit", desc: "We review your seller account health, listings, pricing and advertising to find quick wins." },
  { title: "Setup & Optimisation", desc: "Listings, catalogue and storefront optimised for search ranking and conversion." },
  { title: "Advertising & Growth", desc: "Sponsored ads and promotions managed to grow sales at a profitable cost." },
  { title: "Management & Reporting", desc: "Day-to-day account management, compliance monitoring and clear monthly reports." },
];

export const services: Service[] = [
  /* ------------------------------------------------------------------ SEO */
  {
    slug: "national-seo",
    num: "01.",
    category: "SEO",
    title: "National SEO",
    tags: ["Nationwide Rankings", "Content Strategy"],
    image: "1X67AvdnMaRbDBUVpGRyc4RMs.png",
    desc: "Rank across the entire country for the competitive keywords your customers search every day.",
    tagline: "Reach customers nationwide and rank for the searches that drive real revenue.",
    facts: [
      { label: "Engagement", value: "Monthly retainer" },
      { label: "Ideal for", value: "Brands selling nationwide" },
      { label: "First results", value: "3 to 6 months" },
    ],
    overview: {
      lead: "When customers anywhere in the country search for what you sell, you should be the first name they see.",
      body: "Our national SEO campaigns combine technical SEO, high-intent keyword targeting, authoritative content and quality link building to grow your organic visibility beyond your city, bringing consistent traffic and leads without paying for every click.",
    },
    features: [
      { title: "Keyword Research", desc: "High-intent national keywords mapped to the right pages of your site." },
      { title: "Technical SEO", desc: "Site speed, crawlability, indexing and Core Web Vitals fixed and monitored." },
      { title: "On-Page Optimisation", desc: "Titles, headings, content and internal links tuned for every key page." },
      { title: "Content Marketing", desc: "Blogs, guides and landing pages that build topical authority." },
      { title: "Link Building", desc: "Relevant, high-authority backlinks earned through outreach and PR." },
      { title: "Monthly Reporting", desc: "Clear reports on rankings, traffic, leads and next steps." },
    ],
    stats: [
      { end: 150, suffix: "%", label: "Avg. organic traffic growth" },
      { end: 500, suffix: "+", label: "Page-one keywords" },
      GOOGLE_RATING,
    ],
    process: SEO_PROCESS,
    tools: ["Google Search Console", "Google Analytics 4", "Ahrefs", "SEMrush", "Screaming Frog", "Surfer SEO"],
    faqs: [
      { q: "How long does national SEO take to show results?", a: "Most campaigns see clear movement in 3 to 6 months, with stronger gains compounding after that." },
      { q: "How is national SEO different from local SEO?", a: "Local SEO targets customers near your location; national SEO targets broader keywords across the whole country." },
      { q: "Do you guarantee #1 rankings?", a: "No honest agency can guarantee rankings. We commit to a proven process, transparent reporting and measurable growth." },
    ],
    legacyUrl: "https://ativaitsolutions.com/national-seo-services/",
  },
  {
    slug: "enterprise-seo",
    num: "02.",
    category: "SEO",
    title: "Enterprise SEO",
    tags: ["Large Websites", "Technical SEO"],
    image: "98GChwEtUZ3pOGNJsdwJwQKNuW8.png",
    desc: "Scalable SEO for large, complex websites with thousands of pages and multiple teams.",
    tagline: "SEO built for scale: for large sites, big catalogues and ambitious growth targets.",
    facts: [
      { label: "Engagement", value: "Dedicated team" },
      { label: "Ideal for", value: "Large & multi-site brands" },
      { label: "Reporting", value: "Custom dashboards" },
    ],
    overview: {
      lead: "At enterprise scale, small SEO fixes multiply into millions of visits. We find them and ship them.",
      body: "We work alongside your marketing and development teams to solve technical SEO at scale (crawl budget, site architecture, international SEO, migrations and content operations) with the governance and reporting large organisations need.",
    },
    features: [
      { title: "Technical SEO at Scale", desc: "Crawl budget, indexation and architecture for sites with thousands of pages." },
      { title: "Site Migrations", desc: "Redesigns and platform moves without losing hard-earned rankings." },
      { title: "International SEO", desc: "Hreflang, multi-region and multi-language setups done right." },
      { title: "Content Operations", desc: "Templates and workflows so your teams publish SEO-ready content at volume." },
      { title: "Authority Building", desc: "Digital PR and link acquisition that moves the needle for big brands." },
      { title: "Executive Reporting", desc: "Custom dashboards that tie SEO to traffic, pipeline and revenue." },
    ],
    stats: [
      { end: 10, suffix: "K+", label: "Pages optimised per site" },
      { end: 3, suffix: "x", label: "Avg. organic growth" },
      GOOGLE_RATING,
    ],
    process: SEO_PROCESS,
    tools: ["Google Search Console", "Google Analytics 4", "Looker Studio", "Ahrefs", "SEMrush", "Screaming Frog", "Sitebulb"],
    faqs: [
      { q: "What makes a website 'enterprise' for SEO?", a: "Usually thousands of pages, multiple stakeholders, complex technology or several regions and languages." },
      { q: "Can you work with our in-house team?", a: "Yes. We regularly work alongside in-house marketers and developers, providing strategy, tickets and QA." },
      { q: "Can you help with a website migration?", a: "Yes. We plan redirects, monitor the launch and protect your rankings before, during and after the move." },
    ],
    legacyUrl: "https://ativaitsolutions.com/enterprise-seo-services-top-enterprise-seo-agency/",
  },
  {
    slug: "ecommerce-seo",
    num: "03.",
    category: "SEO",
    title: "eCommerce SEO",
    tags: ["Product Pages", "Category SEO"],
    image: "o3ogdcOwhS3QS4DBAuUscllMM.png",
    desc: "Get your products and categories found on Google and turn organic traffic into sales.",
    tagline: "More organic shoppers, more sales. SEO built for online stores.",
    facts: [
      { label: "Engagement", value: "Monthly retainer" },
      { label: "Platforms", value: "Shopify, WooCommerce & more" },
      { label: "Focus", value: "Revenue, not just traffic" },
    ],
    overview: {
      lead: "Every product page is a salesperson. We make sure Google sends them customers.",
      body: "From category structure and product page optimisation to schema, site speed and content that answers buyer questions, our eCommerce SEO helps your store rank for high-intent shopping searches and convert that traffic into orders.",
    },
    features: [
      { title: "Category Optimisation", desc: "Category pages structured and written to rank for broad buying keywords." },
      { title: "Product Page SEO", desc: "Titles, descriptions, images and reviews optimised for search and conversion." },
      { title: "Product Schema", desc: "Rich results with price, stock and ratings shown directly in Google." },
      { title: "Technical Store SEO", desc: "Faceted navigation, duplicates, pagination and speed issues solved." },
      { title: "Buyer-Focused Content", desc: "Guides and comparisons that capture shoppers earlier in their journey." },
      { title: "Google Shopping Feed", desc: "Merchant Center feed optimised to support free and paid listings." },
    ],
    stats: [
      { end: 120, suffix: "%", label: "Avg. organic revenue growth" },
      { end: 200, suffix: "+", label: "Stores optimised" },
      GOOGLE_RATING,
    ],
    process: SEO_PROCESS,
    tools: ["Shopify", "WooCommerce", "Google Merchant Center", "Google Search Console", "Ahrefs", "SEMrush"],
    faqs: [
      { q: "Which eCommerce platforms do you work with?", a: "Shopify, WooCommerce, BigCommerce, Magento and custom stores." },
      { q: "Do you write product descriptions?", a: "Yes. We write unique, keyword-optimised product and category copy that also sells." },
      { q: "Will SEO help my Google Shopping results?", a: "Yes. A clean product feed and strong product pages improve both free and paid Shopping listings." },
    ],
    legacyUrl: "https://ativaitsolutions.com/ecommerce-seo-services/",
  },
  {
    slug: "local-seo",
    num: "04.",
    category: "SEO",
    title: "Local SEO",
    tags: ["Google Business Profile", "Map Pack"],
    image: "XEj6WJC1s3mykzYlH8FoqCPaLPM.png",
    desc: "Show up in Google Maps and 'near me' searches when local customers are ready to buy.",
    tagline: "Be the first business local customers find, and call.",
    facts: [
      { label: "Engagement", value: "Monthly retainer" },
      { label: "Ideal for", value: "Local & multi-location" },
      { label: "First results", value: "6 to 12 weeks" },
    ],
    overview: {
      lead: "When someone nearby searches for your service, the Map Pack decides who gets the call.",
      body: "We optimise your Google Business Profile, build consistent local citations, earn reviews and create location pages so your business ranks in Google Maps and local results, driving calls, direction requests and walk-ins.",
    },
    features: [
      { title: "Google Business Profile", desc: "Full profile optimisation, posts, photos and Q&A management." },
      { title: "Local Citations", desc: "Consistent name, address and phone across top directories." },
      { title: "Review Strategy", desc: "Systems to earn more 5-star reviews and respond professionally." },
      { title: "Location Pages", desc: "Unique, optimised pages for every city or area you serve." },
      { title: "Local Link Building", desc: "Links from local news, partners and community sites." },
      { title: "Call & Lead Tracking", desc: "See exactly how many calls and leads local SEO brings in." },
    ],
    stats: [
      { end: 3, suffix: "x", label: "Avg. increase in calls" },
      { end: 80, suffix: "%", label: "Clients in the Map Pack" },
      GOOGLE_RATING,
    ],
    process: SEO_PROCESS,
    tools: ["Google Business Profile", "BrightLocal", "Whitespark", "Google Search Console", "Google Analytics 4", "CallRail"],
    faqs: [
      { q: "What is the Google Map Pack?", a: "The top three business listings shown with a map for local searches, where most local clicks and calls happen." },
      { q: "Can you do local SEO for multiple locations?", a: "Yes. We manage profiles, citations and location pages for single and multi-location businesses." },
      { q: "Do I need a physical address?", a: "Service-area businesses can rank too. We set up your profile to show the areas you serve." },
    ],
    legacyUrl: "https://ativaitsolutions.com/local-seo-services-in-miami-fl/",
  },

  /* ------------------------------------------------------------ Marketing */
  {
    slug: "pay-per-click-ppc",
    num: "05.",
    category: "Marketing",
    title: "Pay Per Click (PPC)",
    tags: ["Google Ads", "Microsoft Ads"],
    image: "CHD4COKGGGXZVxUghAEzhSocYMs.png",
    desc: "Profitable Google and Microsoft Ads campaigns that bring qualified leads from day one.",
    tagline: "Instant visibility, qualified leads, and every dollar tracked.",
    facts: [
      { label: "Engagement", value: "Monthly management" },
      { label: "Platforms", value: "Google & Microsoft Ads" },
      { label: "Go-live", value: "Within 1 to 2 weeks" },
    ],
    overview: {
      lead: "PPC should be an investment, not an expense. We run campaigns that pay for themselves.",
      body: "From keyword research and ad copy to landing pages and conversion tracking, we build and manage search, shopping, display and remarketing campaigns focused on one thing: a lower cost per lead and a higher return on ad spend.",
    },
    features: [
      { title: "Search Campaigns", desc: "High-intent keywords and compelling ads that win the click." },
      { title: "Shopping & Performance Max", desc: "Product campaigns that put your catalogue in front of buyers." },
      { title: "Display & Remarketing", desc: "Bring back visitors who didn't convert the first time." },
      { title: "Landing Page Optimisation", desc: "Pages designed and tested to turn clicks into leads." },
      { title: "Conversion Tracking", desc: "Calls, forms and sales tracked accurately in GA4 and Ads." },
      { title: "Bid & Budget Management", desc: "Daily optimisation to cut wasted spend and scale winners." },
    ],
    stats: [
      { end: 4, suffix: "x", label: "Avg. return on ad spend" },
      { end: 35, suffix: "%", label: "Avg. lower cost per lead" },
      GOOGLE_RATING,
    ],
    process: MARKETING_PROCESS,
    tools: ["Google Ads", "Microsoft Ads", "Google Analytics 4", "Google Tag Manager", "Looker Studio", "Optmyzr"],
    faqs: [
      { q: "How much should I spend on PPC?", a: "It depends on your industry and goals. We recommend a starting budget after reviewing your market and competitors." },
      { q: "How quickly will I see results?", a: "Ads can bring traffic the day they go live; performance typically stabilises and improves over the first 4 to 8 weeks." },
      { q: "Do I own my ad account?", a: "Yes. The account and all its data always belong to you." },
    ],
    legacyUrl: "https://ativaitsolutions.com/pay-per-click-ppc/",
  },
  {
    slug: "social-media-marketing",
    num: "06.",
    category: "Marketing",
    title: "Social Media Marketing",
    tags: ["Content Creation", "Paid Social"],
    image: "14lgwWHAoRHK2tOs4a2CIsKgeA.png",
    desc: "Build an audience, grow engagement and drive sales across Facebook, Instagram, LinkedIn and more.",
    tagline: "Social media that builds your brand and your bottom line.",
    facts: [
      { label: "Engagement", value: "Monthly retainer" },
      { label: "Platforms", value: "Meta, LinkedIn, TikTok & more" },
      { label: "Includes", value: "Content, ads, reporting" },
    ],
    overview: {
      lead: "Your customers spend hours on social every day. We make sure they remember your brand.",
      body: "We plan, create and manage content and paid campaigns across the platforms your audience uses, combining scroll-stopping creative with precise targeting to grow followers, engagement, website traffic and sales.",
    },
    features: [
      { title: "Social Strategy", desc: "Platform, audience and content plan aligned to your business goals." },
      { title: "Content Creation", desc: "Posts, reels, stories and graphics designed for each platform." },
      { title: "Paid Social Ads", desc: "Meta, LinkedIn and TikTok campaigns targeted to the right buyers." },
      { title: "Community Management", desc: "Comments and messages answered quickly and on-brand." },
      { title: "Influencer Collaboration", desc: "Partnerships with creators who reach your ideal customers." },
      { title: "Analytics & Reporting", desc: "Clear monthly insights on reach, engagement and conversions." },
    ],
    stats: [
      { end: 250, suffix: "%", label: "Avg. engagement growth" },
      { end: 1, suffix: "M+", label: "Monthly impressions managed" },
      GOOGLE_RATING,
    ],
    process: MARKETING_PROCESS,
    tools: ["Meta Business Suite", "Instagram", "LinkedIn", "TikTok", "Canva", "Hootsuite"],
    faqs: [
      { q: "Which platforms should my business be on?", a: "The ones your customers use. We recommend the right mix after understanding your audience and goals." },
      { q: "Do you create the content?", a: "Yes. Our team handles design, copy and short-form video, and you approve everything before it goes live." },
      { q: "Is ad spend included in the fee?", a: "No. Ad spend is paid directly to the platform; our fee covers strategy, creative and management." },
    ],
    legacyUrl: "https://ativaitsolutions.com/social-media-marketing/",
  },

  /* ---------------------------------------------------------- Development */
  {
    slug: "website-design-development",
    num: "07.",
    category: "Development",
    title: "Website Design & Development",
    tags: ["Custom Websites", "WordPress"],
    image: "sTTRCREZPEQZUOIkX1Dp9DNe4c.png",
    desc: "Fast, modern, SEO-ready websites designed to impress visitors and turn them into customers.",
    tagline: "Websites that look premium, load fast and turn visitors into clients.",
    facts: [
      { label: "Timeline", value: "4 to 8 weeks" },
      { label: "Ideal for", value: "Businesses & brands" },
      { label: "Deliverables", value: "Design, build, launch" },
    ],
    overview: {
      lead: "Your website is your hardest-working salesperson. We design it to sell, around the clock.",
      body: "We plan, design and build responsive, SEO-ready websites on WordPress and modern custom stacks. Every page is crafted around a clear goal, tested on real devices and handed over with a CMS your team can actually use.",
    },
    features: [
      { title: "Custom Web Design", desc: "Unique, on-brand designs. No generic templates." },
      { title: "Responsive Development", desc: "Pixel-perfect on mobile, tablet and desktop." },
      { title: "WordPress & CMS", desc: "Easy-to-edit websites your team can update without code." },
      { title: "SEO-Ready Build", desc: "Clean code, fast loading and technical SEO from day one." },
      { title: "Landing Pages", desc: "Focused, high-converting pages for campaigns and launches." },
      { title: "Integrations", desc: "CRM, forms, payments, booking and analytics connected." },
    ],
    stats: [
      { end: 250, suffix: "+", label: "Websites launched" },
      { end: 90, suffix: "+", label: "Avg. PageSpeed score" },
      GOOGLE_RATING,
    ],
    process: BUILD_PROCESS,
    tools: ["Figma", "WordPress", "Next.js", "React", "Elementor", "Tailwind CSS", "Payload CMS"],
    faqs: [
      { q: "How long does a website take?", a: "A landing page takes around 1 to 2 weeks; a full business website usually takes 4 to 8 weeks." },
      { q: "Will I be able to edit the site myself?", a: "Yes. Every site ships with an easy CMS and a short training session for your team." },
      { q: "Is SEO included?", a: "Technical SEO (speed, structure, meta tags and schema) is built into every project." },
      { q: "Do you offer hosting and maintenance?", a: "Yes, we offer hosting and monthly maintenance plans after launch." },
    ],
    legacyUrl: "https://ativaitsolutions.com/website-design-developement/",
  },
  {
    slug: "shopify-website-development",
    num: "08.",
    category: "Development",
    title: "Shopify Website Design & Development",
    tags: ["Custom Themes", "Store Setup"],
    image: "UQ95vnFnAdGrsTsd15L0zES55s.png",
    desc: "Beautiful, high-converting Shopify stores, from setup and custom themes to apps and migrations.",
    tagline: "Shopify stores designed to sell: beautiful, fast and built to scale.",
    facts: [
      { label: "Timeline", value: "3 to 8 weeks" },
      { label: "Ideal for", value: "D2C & retail brands" },
      { label: "Deliverables", value: "Store, theme, training" },
    ],
    overview: {
      lead: "A great Shopify store doesn't just look good. It makes buying effortless.",
      body: "We design and develop Shopify and Shopify Plus stores with custom themes, smooth checkout journeys and the right apps for your business. Moving from WooCommerce, Magento or another platform? We migrate products, customers and orders safely.",
    },
    features: [
      { title: "Store Setup", desc: "Products, collections, payments, shipping and taxes configured properly." },
      { title: "Custom Theme Design", desc: "A unique storefront designed around your brand and products." },
      { title: "Theme Development", desc: "Custom sections and features built with Liquid and Online Store 2.0." },
      { title: "Store Migration", desc: "Move from WooCommerce, Magento or Wix without losing data or SEO." },
      { title: "App Integration", desc: "Reviews, subscriptions, upsells, ERP and marketing apps connected." },
      { title: "Speed & CRO", desc: "Faster pages and smoother journeys that lift conversion rates." },
    ],
    stats: [
      { end: 150, suffix: "+", label: "Shopify stores built" },
      { end: 30, suffix: "%", label: "Avg. conversion uplift" },
      GOOGLE_RATING,
    ],
    process: BUILD_PROCESS,
    tools: ["Shopify", "Shopify Plus", "Liquid", "Figma", "Klaviyo", "Judge.me"],
    faqs: [
      { q: "Do you build custom Shopify themes?", a: "Yes. We design and develop fully custom themes, or customise a premium theme to fit your budget." },
      { q: "Can you migrate my existing store to Shopify?", a: "Yes. We migrate products, customers, orders and set up redirects to protect your SEO." },
      { q: "Do you work with Shopify Plus?", a: "Yes, including checkout extensibility, B2B and multi-store setups." },
    ],
    legacyUrl: "https://ativaitsolutions.com/shopify-website-development-services/",
  },
  {
    slug: "website-maintenance",
    num: "09.",
    category: "Development",
    title: "Website Maintenance Services",
    tags: ["Security", "Updates & Backups"],
    image: "ufju6f53VXskWbgUU9MRopeQnQI.png",
    desc: "Keep your website secure, fast and up to date, so you can focus on running your business.",
    tagline: "Your website, always secure, always fast, always online.",
    facts: [
      { label: "Engagement", value: "Monthly plan" },
      { label: "Platforms", value: "WordPress, Shopify & custom" },
      { label: "Support", value: "Priority response" },
    ],
    overview: {
      lead: "A website is never 'done'. Without care, it slows down, breaks and becomes a security risk.",
      body: "Our maintenance plans cover updates, backups, security monitoring, uptime checks, speed optimisation and content changes, handled by experts so your website keeps working as hard as you do.",
    },
    features: [
      { title: "Core & Plugin Updates", desc: "Safe, tested updates for your CMS, themes and plugins." },
      { title: "Daily Backups", desc: "Automatic off-site backups with fast restore when needed." },
      { title: "Security Monitoring", desc: "Malware scans, firewall and hack clean-up if anything goes wrong." },
      { title: "Uptime Monitoring", desc: "24/7 checks so we know about downtime before your customers do." },
      { title: "Speed Optimisation", desc: "Regular performance tuning to keep pages loading fast." },
      { title: "Content Updates", desc: "Text, image and page changes handled by our team." },
    ],
    stats: [
      { end: 99, suffix: ".9%", label: "Uptime monitored" },
      { end: 24, suffix: "/7", label: "Security monitoring" },
      GOOGLE_RATING,
    ],
    process: [
      { title: "Website Health Check", desc: "We audit security, speed, backups and plugins to see where your site stands today." },
      { title: "Fix & Secure", desc: "Critical issues fixed, security hardened and backups set up before anything else." },
      { title: "Ongoing Care", desc: "Updates, monitoring and content changes handled every month by our team." },
      { title: "Monthly Report", desc: "A clear summary of what we did, uptime, speed and recommendations." },
    ],
    tools: ["WordPress", "Shopify", "Cloudflare", "Wordfence", "UptimeRobot", "Google PageSpeed"],
    faqs: [
      { q: "What platforms do you maintain?", a: "WordPress, WooCommerce, Shopify and custom-built websites." },
      { q: "What happens if my site gets hacked?", a: "We clean the malware, restore from backup and harden security to prevent it happening again." },
      { q: "Can I cancel anytime?", a: "Yes. Our maintenance plans are monthly with no long-term lock-in." },
    ],
    legacyUrl: "https://ativaitsolutions.com/website-maintenance-services/",
  },
  {
    slug: "mobile-application-development",
    num: "10.",
    category: "Development",
    title: "Mobile Application Development",
    tags: ["iOS & Android", "Cross-Platform"],
    image: "ajtJWvKeh1PgeHUaU7OSjQvtxxo.png",
    desc: "iOS and Android apps that users love, from idea and design to launch on the App Store and Google Play.",
    tagline: "From idea to App Store: mobile apps built to delight and scale.",
    facts: [
      { label: "Timeline", value: "8 to 16 weeks" },
      { label: "Platforms", value: "iOS & Android" },
      { label: "Deliverables", value: "Design, app, launch" },
    ],
    overview: {
      lead: "Great apps feel simple. Getting there takes strategy, design and solid engineering.",
      body: "We design and build native and cross-platform mobile apps with React Native and Flutter, complete with secure backends, APIs, admin panels and analytics. We then launch them on the App Store and Google Play and keep improving them after release.",
    },
    features: [
      { title: "App Strategy & MVP", desc: "Scope the right first version to launch faster and learn sooner." },
      { title: "UI/UX Design", desc: "Intuitive, beautiful interfaces designed for mobile first." },
      { title: "Cross-Platform Apps", desc: "One codebase for iOS and Android with React Native or Flutter." },
      { title: "Backend & APIs", desc: "Secure, scalable servers, databases and admin dashboards." },
      { title: "App Store Launch", desc: "Submission, approval and store listing handled end to end." },
      { title: "Support & Updates", desc: "Bug fixes, OS updates and new features after launch." },
    ],
    stats: [
      { end: 40, suffix: "+", label: "Apps launched" },
      { end: 4, suffix: ".7", label: "Avg. app store rating" },
      GOOGLE_RATING,
    ],
    process: BUILD_PROCESS,
    tools: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Node.js", "Figma"],
    faqs: [
      { q: "Native or cross-platform: which should I choose?", a: "Cross-platform suits most apps and saves time and cost; native is best for heavy device features or performance." },
      { q: "How much does an app cost?", a: "It depends on features and complexity. We'll give you a clear estimate after a short discovery call." },
      { q: "Do you publish the app to the stores?", a: "Yes. We handle App Store and Google Play submission, listings and approval." },
    ],
    legacyUrl: "https://ativaitsolutions.com/mobile-application-development/",
  },

  /* ----------------------------------------------------------- E-Commerce */
  {
    slug: "walmart-marketplace",
    num: "11.",
    category: "E-Commerce",
    title: "Walmart Marketplace",
    tags: ["Seller Account", "Walmart Ads"],
    image: "JC9g41FZfjg6A12akJOFx9s38.png",
    desc: "Launch, manage and grow your Walmart Marketplace store with expert listing, ads and account management.",
    tagline: "Your next level of Walmart success starts here.",
    facts: [
      { label: "Engagement", value: "Monthly management" },
      { label: "Ideal for", value: "New & established sellers" },
      { label: "Includes", value: "Listings, ads, WFS" },
    ],
    overview: {
      lead: "Walmart Marketplace is one of the fastest-growing places to sell online. We help you win on it.",
      body: "From seller account approval and onboarding to listing optimisation, Walmart Fulfillment Services (WFS), Sponsored Products and day-to-day account health, our Walmart specialists manage everything needed to grow your sales profitably.",
    },
    features: [
      { title: "Account Setup & Approval", desc: "Seller application, onboarding and store configuration handled for you." },
      { title: "Listing Optimisation", desc: "Titles, descriptions, images and attributes optimised for Walmart search." },
      { title: "Walmart Sponsored Ads", desc: "Sponsored Products campaigns managed for profitable growth." },
      { title: "WFS Management", desc: "Walmart Fulfillment Services setup, inventory and shipment planning." },
      { title: "Account Health", desc: "Performance metrics, policy compliance and issue resolution." },
      { title: "Pricing & Buy Box", desc: "Competitive pricing strategy to win and keep the Buy Box." },
    ],
    stats: [
      { end: 200, suffix: "+", label: "Walmart sellers supported" },
      { end: 3, suffix: "x", label: "Avg. sales growth" },
      GOOGLE_RATING,
    ],
    process: MARKETPLACE_PROCESS,
    tools: ["Walmart Seller Center", "Walmart Connect", "WFS", "Helium 10", "Google Sheets", "Looker Studio"],
    faqs: [
      { q: "Can you help me get approved on Walmart Marketplace?", a: "Yes. We prepare and submit your application and guide you through onboarding once approved." },
      { q: "What is WFS?", a: "Walmart Fulfillment Services. Walmart stores, packs and ships your orders, often boosting visibility and conversion." },
      { q: "Do you manage Walmart advertising?", a: "Yes, we run and optimise Walmart Sponsored Products and related ad campaigns." },
    ],
    legacyUrl: "https://ativaitsolutions.com/walmart-seller-services/",
  },
  {
    slug: "amazon-seller-services",
    num: "12.",
    category: "E-Commerce",
    title: "Amazon Seller Services",
    tags: ["Seller Central", "Amazon PPC"],
    image: "Bl6gxiC5hflBodYZVUrWGCA58.png",
    desc: "Grow on Amazon with optimised listings, profitable PPC, brand registry and full account management.",
    tagline: "Rank higher, sell more and grow profitably on Amazon.",
    facts: [
      { label: "Engagement", value: "Monthly management" },
      { label: "Ideal for", value: "Brands & private label" },
      { label: "Includes", value: "Listings, PPC, FBA" },
    ],
    overview: {
      lead: "Amazon rewards sellers who get the details right. We handle every one of them.",
      body: "Our Amazon specialists manage your Seller Central account end to end (keyword-rich listings, A+ Content, Brand Registry, Sponsored Ads, FBA inventory and account health) so you can grow sales without the day-to-day headaches.",
    },
    features: [
      { title: "Account Setup", desc: "Seller Central registration, verification and store setup." },
      { title: "Listing Optimisation", desc: "Keyword-rich titles, bullets, backend terms and images that convert." },
      { title: "A+ Content & Storefront", desc: "Brand Story, A+ Content and Storefront design for registered brands." },
      { title: "Amazon PPC", desc: "Sponsored Products, Brands and Display campaigns that lower ACoS." },
      { title: "FBA Management", desc: "Inventory planning, shipments and fee optimisation." },
      { title: "Account Health", desc: "Suspension prevention, appeals, reviews and compliance monitoring." },
    ],
    stats: [
      { end: 300, suffix: "+", label: "Amazon listings optimised" },
      { end: 25, suffix: "%", label: "Avg. ACoS reduction" },
      GOOGLE_RATING,
    ],
    process: MARKETPLACE_PROCESS,
    tools: ["Amazon Seller Central", "Amazon Ads", "Brand Registry", "Helium 10", "Jungle Scout", "Keepa"],
    faqs: [
      { q: "Do you work with new Amazon sellers?", a: "Yes. We help new sellers set up correctly and established brands scale further." },
      { q: "Can you help with a suspended account?", a: "Yes. We review the issue, prepare a plan of action and support the appeal process." },
      { q: "What does Amazon PPC management include?", a: "Keyword research, campaign structure, bid management, negative keywords and monthly reporting." },
    ],
    legacyUrl: "https://ativaitsolutions.com/amazon-seller-services/",
  },
  {
    slug: "shopify-services",
    num: "13.",
    category: "E-Commerce",
    title: "Shopify Services",
    tags: ["Store Management", "Growth Marketing"],
    image: "jM0GlpiQxnZynEXtkmJaKRwKHbY.png",
    desc: "Ongoing Shopify store management and marketing: products, apps, email, ads and conversion growth.",
    tagline: "Your Shopify store, managed and growing, every single month.",
    facts: [
      { label: "Engagement", value: "Monthly management" },
      { label: "Ideal for", value: "Growing Shopify brands" },
      { label: "Includes", value: "Store, email, ads, CRO" },
    ],
    overview: {
      lead: "Launching the store is step one. Growing it month after month is where we come in.",
      body: "We act as your Shopify team, handling product uploads, store updates, apps, email and SMS marketing, ads and conversion optimisation, so your store keeps improving and sales keep climbing.",
    },
    features: [
      { title: "Store Management", desc: "Products, collections, inventory and content kept up to date." },
      { title: "Conversion Optimisation", desc: "Testing and improvements that turn more visitors into buyers." },
      { title: "Email & SMS Marketing", desc: "Klaviyo flows and campaigns that drive repeat sales." },
      { title: "Shopify Ads", desc: "Google Shopping and Meta campaigns tied to store revenue." },
      { title: "App Management", desc: "The right apps installed, configured and kept lean." },
      { title: "Analytics & Reporting", desc: "Clear reports on sales, conversion and customer value." },
    ],
    stats: [
      { end: 40, suffix: "%", label: "Avg. revenue growth" },
      { end: 150, suffix: "+", label: "Shopify brands supported" },
      GOOGLE_RATING,
    ],
    process: MARKETPLACE_PROCESS,
    tools: ["Shopify", "Klaviyo", "Google Merchant Center", "Meta Ads", "Google Analytics 4", "Hotjar"],
    faqs: [
      { q: "How is this different from Shopify development?", a: "Development builds or rebuilds your store; Shopify Services is ongoing management and marketing to grow it." },
      { q: "Can you manage a store you didn't build?", a: "Yes. We start with an audit, then take over day-to-day management and growth." },
      { q: "Is there a minimum contract?", a: "We work month to month, though most growth programmes show their best results after 3 months." },
    ],
    legacyUrl: "https://ativaitsolutions.com/shopify-services/",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** "Other services" for a detail page: same category first, then the rest. */
export function getRelatedServices(s: Service, count = 3) {
  const same = services.filter((o) => o.slug !== s.slug && o.category === s.category);
  const rest = services.filter((o) => o.slug !== s.slug && o.category !== s.category);
  return [...same, ...rest].slice(0, count);
}
