export interface CompanyLogo {
  name: string;
  src: string;
}

const siteLogo = (file: string) => `/site-assets/images/${file}`;

export const PLACEMENT_LOGOS: CompanyLogo[] = [
  { name: "App Mechanic", src: siteLogo("app_mechanic_logo.png") },
  { name: "Social GTM", src: siteLogo("social_gtm.avif") },
  { name: "Cubix Technologies", src: siteLogo("cubix_technology_logo.webp") },
  { name: "Development Logics", src: siteLogo("Development_logics_logo.png") },
  { name: "Richest Soft", src: siteLogo("richest_soft_logo.svg") },
  { name: "Social Simba", src: siteLogo("social_Simba.png") },
  { name: "Swiftedge Solutions", src: siteLogo("swiftedge_solutions_logo.webp") },
  { name: "Cube Infotech", src: siteLogo("cubeinfotech_logo.png") },
  { name: "Unmetered Technologies", src: siteLogo("unmeteredtechnologies_logo.png") },
  { name: "Vagabond", src: siteLogo("vagabond_logo.png") },
  { name: "Signore", src: siteLogo("signore_black.png") },
];

export const INDUSTRY_LOGOS: CompanyLogo[] = [
  { name: "Amazon", src: siteLogo("amazon-logo-amazon-icon.webp") },
  { name: "Samsung", src: siteLogo("samsung_logo.png") },
  { name: "Google", src: siteLogo("google_PNG1.webp") },
  { name: "Apple", src: siteLogo("apple-logo-logo-icons-31.png") },
  { name: "Flipkart", src: siteLogo("Flipkart-logo.webp") },
  { name: "Swiggy", src: siteLogo("swiggy.webp") },
  { name: "Zomato", src: siteLogo("Zomato-logo.webp") },
];
