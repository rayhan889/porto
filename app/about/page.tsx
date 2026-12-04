import React from "react";
import { useContentStore } from "@/store/useContentStore";
import { type Metadata } from "next";
import Link from "next/link";
import { DataTable } from "@/components/ui/DataTable";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";

const CATEGORY_LABELS: Record<string, string> = {
  lang: "Languages",
  framework: "Frameworks",
  database: "Databases",
  container: "Container",
  testing: "Testing",
  tool: "Tools",
  "big-data": "Big Data",
};

const CATEGORY_ORDER = [
  "lang",
  "framework",
  "database",
  "container",
  "testing",
  "tool",
  "big-data",
];

const ExternalLink = ({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) => (
  <Link
    href={href || "#"}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block text-foreground border-b border-transparent hover:border-muted-foreground/50 transition-colors duration-300"
  >
    {children}
  </Link>
);

const TableSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col w-full space-y-3">
    <h2 className="font-bold text-foreground font-mono">{title}</h2>
    {children}
  </div>
);

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "About | Rayhan Atmadja",
    description:
      "Get to know me more if you would. There's something interesting here.",
  };
}

export default function AboutPage() {
  const experiences = useContentStore.getState().experiences;
  const educations = useContentStore.getState().educations;
  const awardsCertifications = useContentStore.getState().awardsCertifications;
  const stacks = useContentStore.getState().stacks;

  const stacksByCategory = CATEGORY_ORDER.map((category) => ({
    category,
    items: stacks.filter((stack) => (stack.category ?? "tool") === category),
  })).filter((group) => group.items.length > 0);

  return (
    <section className="w-full mx-auto flex flex-col space-y-12">
      <div className="flex flex-col items-start space-y-2">
        <PageBreadcrumb page="About" />
        <h3 className={`tracking-tighter font-bold text-3xl`}>
          You can define Me as...
        </h3>
        <p className="text-sm md:text-base leading-relaxed text-justify">
          Someone who enjoys building something fun. challenging. likely new in
          my own way. Lately taking interest in cooking some backend system with
          Rust and Springboot.
        </p>
      </div>

      <TableSection title="Stack">
        <DataTable
          rows={stacksByCategory}
          getKey={(group) => group.category}
          columns={[
            {
              header: "Category",
              muted: true,
              className: "w-1/4",
              cell: (group) =>
                CATEGORY_LABELS[group.category] ?? group.category,
            },
            {
              header: "Technologies",
              cell: (group) =>
                group.items.map((item, i) => (
                  <React.Fragment key={item.title}>
                    <ExternalLink href={item.link}>{item.title}</ExternalLink>
                    {i < group.items.length - 1 && ", "}
                  </React.Fragment>
                )),
            },
          ]}
        />
      </TableSection>

      <TableSection title="Experiences">
        <DataTable
          rows={experiences}
          getKey={(exp, i) => `${exp.slug ?? exp.title}-${i}`}
          columns={[
            {
              header: "Date",
              muted: true,
              className: "w-1/4",
              cell: (exp) => `${exp.startDate} – ${exp.endDate}`,
            },
            { header: "Role", className: "w-2/5", cell: (exp) => exp.title },
            {
              header: "Company",
              cell: (exp) => (
                <ExternalLink href={exp.companyUrl}>{exp.company}</ExternalLink>
              ),
            },
          ]}
        />
      </TableSection>

      <TableSection title="Educations">
        <DataTable
          rows={educations}
          getKey={(edu, i) => `${edu.school}-${i}`}
          columns={[
            {
              header: "Period",
              muted: true,
              className: "w-1/4",
              cell: (edu) => `${edu.startDate} – ${edu.endDate}`,
            },
            { header: "Major", className: "w-2/5", cell: (edu) => edu.major },
            {
              header: "Institution",
              cell: (edu) => (
                <ExternalLink href={edu.schoolUrl}>{edu.school}</ExternalLink>
              ),
            },
          ]}
        />
      </TableSection>

      <TableSection title="Awards & Certifications">
        <DataTable
          rows={awardsCertifications}
          getKey={(award, i) => `${award.title}-${i}`}
          columns={[
            {
              header: "Date",
              muted: true,
              className: "w-1/4",
              cell: (award) => award.date,
            },
            {
              header: "Title",
              className: "w-2/5",
              cell: (award) => (
                <ExternalLink href={award.certUrl}>{award.title}</ExternalLink>
              ),
            },
            { header: "Issuer", cell: (award) => award.issuer },
          ]}
        />
      </TableSection>
    </section>
  );
}
