import { CareerSearchPageClient } from "@/components/CareerSearchPage";
import { CareerSearchJob, CareerSearchPageData, careerSearchPageData } from "./career-search-page.data";
import type { Metadata } from "next";
import { getBanner, getCareersVacancies, getMetaData } from "@/api/CMS.api";
import { BannersProps, MetaDataProps, VacancyProps } from "@/interfaces";
import { CareerHeroContent } from "../career-page.data";

async function getPageMetaData(): Promise<MetaDataProps | null> {
  try {
    return (await getMetaData("Vacancies")) as MetaDataProps;
  } catch (error) {
    console.error("Error fetching meta data:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const metaData = await getPageMetaData();
  const banner = (await getBanner("Vacancies")) as BannersProps;

  return {
    title: metaData?.meta_title || "",
    description: metaData?.meta_description || "",
    keywords: metaData?.meta_keywords || "",
    alternates: {
      canonical: metaData?.canonical_tag || "",
    },
    openGraph: {
      title: metaData?.meta_title,
      description: metaData?.meta_description,
      type: "website",
      url: metaData?.canonical_tag,
      siteName: "Panchshil Realty",
      images: [
        {
          url: banner.og_image,
          width: 1200,
          height: 630,
          alt: metaData?.meta_title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaData?.meta_title,
      description: metaData?.meta_description,
      images: [banner.og_image],
    },
  };
}

const toAbsoluteAssetUrl = (imageUrl: string | undefined): string => {
  if (!imageUrl) return "";
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_API_ENDPOINT || "";
  if (!baseUrl) {
    return imageUrl;
  }

  return `${baseUrl.replace(/\/$/, "")}/${imageUrl.replace(/^\//, "")}`;
};

let banner: BannersProps | null = null;
try {
  banner = (await getBanner("Careers")) as BannersProps;
} catch (error) {
  console.error("Error fetching banner:", error);
}

const hero = {} as CareerHeroContent;
if (banner) {
  hero.imageSrc = toAbsoluteAssetUrl(banner.banner_image) || "";
  hero.title = banner.banner_image_caption;
  hero.description = banner.banner_image_description;
}

const pageContent = { ...careerSearchPageData };

pageContent.hero = {
  ...pageContent.hero,
  ...hero,
};

export default async function CareerSearchPage() {
  const vacancies = (await getCareersVacancies() as VacancyProps[]);

  const jobs: CareerSearchJob[] = vacancies.map((vacancy) => {
  const jobUrl = vacancy.job_application_url;

  return {
    id: vacancy.job_id,
    title: vacancy.job_title,
    employmentType: "Full Time",
    location: vacancy.job_location,
    department: vacancy.job_department,
    applyHref: jobUrl,
    learnMoreHref: jobUrl,
    sections: [
      {
        id: "job-description",
        label: "Job Description",
        title: "Job Description",
        paragraphs: vacancy.job_description || "",
      },
      {
        id: "job-education-required",
        label: "Job Education Required",
        title: "Job Education Required",
        paragraphs: vacancy.job_education_required || "",
      },
      {
        id: "job-experience-required",
        label: "Job Experience Required",
        title: "Job Experience Required",
        paragraphs: vacancy.job_experience_required || "",
      },
    ],
  };
});

const pageContent: CareerSearchPageData = {
  ...careerSearchPageData,
  jobs,
};
  
  return <CareerSearchPageClient data={pageContent} />;
}
