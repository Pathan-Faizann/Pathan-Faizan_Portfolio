import type { Metadata } from "next";
import HomeClient from "@/components/layout/HomeClient";
import {
  PERSON_ALTERNATE_NAME,
  PERSON_COMPANY,
  PERSON_EDUCATION,
  PERSON_EMAIL,
  PERSON_JOB_TITLE,
  PERSON_NAME,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_PROFILES,
  VERIFIED_SKILLS,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PERSON_NAME,
        alternateName: PERSON_ALTERNATE_NAME,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/me.jpeg`,
        jobTitle: PERSON_JOB_TITLE,
        description: SITE_DESCRIPTION,
        email: `mailto:${PERSON_EMAIL}`,
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: PERSON_COMPANY,
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: PERSON_EDUCATION,
        },
        sameAs: [SOCIAL_PROFILES.linkedin, SOCIAL_PROFILES.github],
        knowsAbout: [...VERIFIED_SKILLS],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Faizan Pathan Portfolio",
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        author: {
          "@id": `${SITE_URL}/#person`,
        },
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeClient />
    </>
  );
}
