import HealthcareWebsitePage from "@/components/healthcare-website";

export const metadata = {
  title: "Healthcare Website Development Services | SVM IT Solution",
  description:
    "Build a professional healthcare website for your hospital, clinic or medical practice. Get responsive design, appointment booking, SEO-friendly structure and ongoing support.",
  keywords: [
    "Healthcare Website Development",
    "Medical Website Design",
    "Hospital Website Development",
    "Clinic Website Design",
    "Doctor Website Development",
    "Healthcare Web Design Services",
    "Medical Practice Website",
    "Hospital Web Design",
  ],
  authors: [{ name: "svm it solution", url: "https://www.svmitsolution.com/healthcare-website-development" }],
  alternates: {
    canonical: "https://www.svmitsolution.com/healthcare-website-development",
  },
  openGraph: {
    title: "Professional Healthcare Website Design & Development",
    description:
      "Create a modern healthcare website that helps patients discover your services, explore your facilities and request appointments online.",
    url: "https://www.svmitsolution.com/healthcare-website-development",
    images: [
      {
        url: "https://www.svmitsolution.com/logo.png",
        width: 1200,
        height: 630,
        alt: "SVM IT Solution",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Healthcare Website Design & Development",
    description:
      "Create a modern healthcare website that helps patients discover your services, explore your facilities and request appointments online.",
    images: ["https://www.svmitsolution.com/logo.png"],
  },
};

export default function Page() {
  return <HealthcareWebsitePage />;
}
