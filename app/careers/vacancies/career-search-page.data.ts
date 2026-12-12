import type { CareerHeroContent } from "../career-page.data";

export type CareerSearchJobSection = {
  id: string;
  label: string;
  title: string;
  paragraphs?: string;
};

export type CareerSearchJob = {
  id: string;
  title: string;
  employmentType: string;
  location: string;
  department: string;
  applyHref: string;
  learnMoreHref: string;
  sections: CareerSearchJobSection[];
};

export type CareerSearchPageData = {
  hero: CareerHeroContent;
  jobs: CareerSearchJob[];
  itemsPerPage: number;
};

export const careerSearchPageData: CareerSearchPageData = {
  hero: {
    imageSrc: "/assets/images/career/build-career-that-shape-cities.png",
    title: "Build The Future With Panchshil Realty",
    description:
      "Join a team that shapes skylines, builds communities and redefines real-estate excellence.",
    primaryCta: {
      label: "Search Open Positions",
      href: "#job-listings",
    },
    secondaryCta: {
      label: "Discover Life @ Panchshil",
      href: "/staging/careers/life-at-panchshil",
    },
  },
  itemsPerPage: 10,
  jobs: [
    {
      id: "incharge",
      title: "Incharge",
      employmentType: "Full Time",
      location: "Pune",
      department: "MEP Design & Liasoning",
      applyHref: "https://hrms.panchshil.com/job-invite/1512/",
      learnMoreHref: "https://hrms.panchshil.com/job-invite/1512/",
      sections: [
        {
          id: "job-description",
          label: "Job Description",
          title: "Job Description",
          paragraphs: "Job Responsiblities\n \nNew Building Services – Design Coordination & Approvals\nWork closely with the Managing Director on design direction for new building services.\nCoordinate with external MEP consultants to ensure timely submissions and adherence to design intent.\nFollow up on design deliverable deadlines and ensure accurate and complete GFCs (Good for Construction drawings).\nReview, validate, and release GFCs to site teams to enable seamless project execution.\nEnsure all designs comply with statutory norms, project requirements, and Panchshil quality standards.\n2. Project Deliverables – Office Turnkey Fitouts & Refurbishment Works\nDrive MEP design deliverables for corporate office fitouts, campus civil upgrades, and interior refurbishment projects.\nCoordinate with architectural, structural, and services teams to ensure design-execution alignment.\nProvide timely project inputs, clarifications, and technical support to site teams.\nTrack and verify MEP design dependencies to ensure smooth fitout progress and adherence to project timelines.",
        },
        {
          id: "job-education-required",
          label: "Job Education Required",
          title: "Job Education Required",
          paragraphs: "Degree or Diploma in Mechanical / Civil Engineering",
        },
        {
          id: "job-experience-required",
          label: "Job Experience Required",
          title: "Job Experience Required",
          paragraphs: "Proven experience in MEP design, coordination, and liaisoning for commercial/corporate interior or large-scale real estate projects.\nStrong understanding of HVAC, Electrical, Plumbing, Fire-Fighting & ELV systems.\nAbility to independently manage consultant coordination and client-facing technical discussions.\nExcellent communication, analytical, and problem-solving skills.\nCompetency in reviewing drawings, statutory requirements, and design standards"
        }
      ],
    }
  ],
};
