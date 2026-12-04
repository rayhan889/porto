import { create } from "zustand";
import type {
  AwardCertifItem,
  EducationItem,
  ExperienceItem,
  StackItem,
  WorkItem,
} from "@/lib/types";
import { SpringIcon } from "@/components/icon/SpringIcon";
import { GoIcon } from "@/components/icon/GoIcon";
import { DockerIcon } from "@/components/icon/DockerIcon";
import { PostgresIcon } from "@/components/icon/PostgresIcon";
import { GrafanaIcon } from "@/components/icon/GrafanaIcon";
import { TypescriptIcon } from "@/components/icon/TypescriptIcon";
import { PythonIcon } from "@/components/icon/PythonIcon";
import { RedisIcon } from "@/components/icon/RedisIcon";
import { ReactIcon } from "@/components/icon/ReactIcon";
import { JavaIcon } from "@/components/icon/JavaIcon";
import { MySqlIcon } from "@/components/icon/MySqlIcon";
import { MongoDBIcon } from "@/components/icon/MongoDBIcon";
import { NextJSIcon } from "@/components/icon/NextJSIcon";
import { KafkaIcon } from "@/components/icon/KafkaIcon";

const experiences: ExperienceItem[] = [
  {
    title: "Coding Teacher",
    slug: "coding-teacher",
    company: "Timedoor Academy",
    companyUrl: "https://timedooracademy.com/id/",
    location: "Surabaya, Indonesia",
    type: "On Site, Part Time",
    startDate: "Jul 2026",
    endDate: "Sept 2026",
  },
  {
    title: "AI Engineer Cohort",
    slug: "ai-engineer-cohort",
    company: "Dicoding DBS 2026",
    companyUrl: "https://www.dicoding.com",
    location: "Bandung, Indonesia",
    type: "Remote, Internship",
    startDate: "Feb 2026",
    endDate: "Jul 2026",
    description: `Built a personalized chatbot specialized in the educational field integrated with RAG (Retrieval Augmented Generation).`,
  },
  {
    title: "Backend Engineer",
    slug: "backend-engineer",
    company: "DOT Indonesia",
    companyUrl: "https://dot.co.id",
    location: "Malang, Indonesia",
    type: "Hybrid, Internship",
    startDate: "Jun 2025",
    endDate: "Nov 2025",
    description:
      "Develop backend services for Pupuk Indonesia payroll web application using Go. Maintained new features, including database synchronization and background jobs",
  },
  {
    title: "Teaching and Practicum Assistant",
    slug: "teaching-and-practicum-assistant",
    company: "Informatics Engineering Department, UNESA",
    companyUrl: "https://unesa.ac.id",
    location: "Surabaya, Indonesia",
    type: "Onsite, Part-Time",
    startDate: "Jul 2024",
    endDate: "Jul 2025",
    description: `Conduct and assess the practicum session for students of Informatics’24 for basic programming and data structure subjects.`,
  },
  {
    title: "Software Engineering Lab Assistant",
    slug: "software-engineering-lab-assistant",
    company: "UNESA",
    companyUrl: "https://unesa.ac.id",
    location: "Surabaya, Indonesia",
    type: "Onsite, Part-Time",
    startDate: "Jul 2024",
    endDate: "Jul 2026",
    description:
      "Assisted lecturers and students in software engineering lab sessions, guiding practicals and reviewing student work.",
  },
  {
    title: "Web Programmer",
    slug: "web-programmer",
    company: "PT. Venturo Pro",
    companyUrl: "https://venturo.id/",
    location: "Malang, Indonesia",
    type: "Onsite, Internship",
    startDate: "Jun 2022",
    endDate: "Nov 2022",
    description:
      "Built a internal project management (Space) application integrating Laravel for backend service with AngularJS as frontend service.",
  },
];

const educations: EducationItem[] = [
  {
    major: "Computer Science",
    school: "UNESA",
    schoolUrl: "https://unesa.ac.id/",
    startDate: "Jul 2023",
    endDate: "Present",
  },
  {
    major: "Software Engineering",
    school: "SMK Telkom Malang",
    schoolUrl: "https://www.smktelkom-mlg.sch.id/",
    startDate: "Jul 2020",
    endDate: "May 2023",
  },
];

const works: WorkItem[] = [
  {
    title: "ETL Streaming Pipeline",
    category: "Data Engineering",
    projectUrl: "https://github.com/rayhan889/mock-streamprocess",
    description:
      "A mock streaming pipeline that simulates ingesting tweets, cleaning them, and sinking the results to MongoDB. Built as a Kafka producer/consumer chain in Go.",
    technologies: ["Go", "Kafka", "MongoDB", "Docker", "Python", "PySpark"],
    blank: true,
  },
  {
    title: "XStream",
    category: "Node Package",
    projectUrl: "https://github.com/rayhan889/xstream",
    description:
      "Web crawl engine to simulate near real-time stream from X API. Output clean NDJSON",
    technologies: ["Playwright", "GraphQL", "Typescript", "Puppeteer"],
    blank: true,
  },
  {
    title: "Ergosense AI Model",
    category: "Machine Learning",
    projectUrl: "https://github.com/Ergo-Sense/ergosense-ai",
    description: `ML stuff for Ergosense (Drowsiness detection web app). Inc: data manifest, normalization, windowing, baseline with EAR + PERCLOS + CLOSDUR and ST-GCN. Using UTA-RLDD dataset.`,
    technologies: ["PyTorch", "Mediapipe", "Pandas", "NumPy"],
    blank: true,
  },
  {
    title: "Tale of Samurai",
    category: "Game",
    projectUrl: "/projects/tale-of-samurai",
    description:
      "Turn-based samurai themed game inspired by the old school Pokemon game model. Players take on the role of a samurai and get the first turn to attack two enemies, who are devils (which called yorei and gotoku in this game).",
    technologies: ["Pygame", "Python"],
    blank: false,
  },
  {
    title: "Simakerja",
    category: "Web App",
    projectUrl: "https://app.simakerja.com/",
    description:
      "Fakultas Teknik(FT) UNESA's web app for managing partner cooperation and arrangement for any MBKM programs.",
    technologies: ["Spring Boot", "React", "PostgreSQL", "Docker"],
    blank: true,
  },
  {
    title: "Edu Assist Backend",
    category: "REST API",
    projectUrl: "https://edu-assist-be.onrender.com/docs",
    description:
      "Backend REST API for Edu Assist. A Web app that acts as a learning assistant powered with RAG.",
    technologies: ["Go", "PostgreSQL", "Docker"],
    blank: true,
  },
  {
    title: "Go Clean Architecture Boilerplate",
    category: "Boilerplate",
    projectUrl: "https://github.com/rayhan889/go-template",
    description:
      "A boilerplate for building Go applications with a clean architecture.",
    technologies: ["Go"],
    blank: true,
  },
  {
    title: "NestJS Template",
    category: "Boilerplate",
    projectUrl: "https://github.com/rayhan889/nestjs-template",
    description:
      "A boilerplate for building NestJS applications with a clean architecture.",
    technologies: ["TypeScript", "NestJS"],
    blank: true,
  },
  {
    title: "Naya",
    category: "Web App",
    projectUrl: "https://github.com/wearesyntesa/naya",
    description:
      "Syntesa knowledge base system managed through Keystatic with NextJS, stored as MDX.",
    technologies: ["NextJS", "Keystatic"],
    blank: true,
  },
];

const awardsCertifications: AwardCertifItem[] = [
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS",
    date: "Jan 2026",
    certUrl:
      "https://drive.google.com/file/d/1kK_z29B1LmpaWOZgYyli92DksCxT5Iaa/view?usp=sharing",
  },
  {
    title: "Build Serverless Applications with Cloud Run Functions",
    issuer: "Google Cloud",
    date: "Jan 2026",
    certUrl:
      "https://www.skills.google/public_profiles/63c4f142-0e83-41e7-856c-b89ede1426ee/badges/21719703",
  },
  {
    title: "The Basics of Google Cloud Compute ",
    issuer: "Google Cloud",
    date: "Jan 2026",
    certUrl:
      "https://www.skills.google/public_profiles/63c4f142-0e83-41e7-856c-b89ede1426ee/badges/21680722",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "IBM SkillsBuild",
    date: "Dec 2025",
    certUrl:
      "https://drive.google.com/file/d/1u05hgnneewyVvfLKsxS3GIM1tBvbHT_-/view?usp=sharing",
  },
];

const stacks: StackItem[] = [
  { title: "Go", icon: GoIcon, link: "https://go.dev/", category: "lang" },
  {
    title: "Springboot",
    icon: SpringIcon,
    link: "https://spring.io/projects/spring-boot",
    category: "framework",
  },
  {
    title: "Docker",
    icon: DockerIcon,
    link: "https://www.docker.com/",
    category: "container",
  },
  {
    title: "Postgres",
    icon: PostgresIcon,
    link: "https://www.postgresql.org/",
    category: "database",
  },
  {
    title: "Grafana",
    icon: GrafanaIcon,
    link: "https://grafana.com/",
    category: "testing",
  },
  {
    title: "Typescript",
    icon: TypescriptIcon,
    link: "https://www.typescriptlang.org/",
    category: "lang",
  },
  {
    title: "Python",
    icon: PythonIcon,
    link: "https://www.python.org/",
    category: "lang",
  },
  {
    title: "Redis",
    icon: RedisIcon,
    link: "https://redis.io/",
    category: "database",
  },
  {
    title: "React",
    icon: ReactIcon,
    link: "https://react.dev/",
    category: "framework",
  },
  {
    title: "Java",
    icon: JavaIcon,
    link: "https://www.java.com/en/",
    category: "lang",
  },
  {
    title: "MySQL",
    icon: MySqlIcon,
    link: "https://www.mysql.com/",
    category: "database",
  },
  {
    title: "MongoDB",
    icon: MongoDBIcon,
    link: "https://www.mongodb.com/",
    category: "database",
  },
  {
    title: "NextJS",
    icon: NextJSIcon,
    link: "https://nextjs.org/",
    category: "framework",
  },
  {
    title: "Kafka",
    icon: KafkaIcon,
    link: "https://kafka.apache.org/",
    category: "big-data",
  },
];

interface ContentStore {
  experiences: ExperienceItem[];
  works: WorkItem[];
  educations: EducationItem[];
  awardsCertifications: AwardCertifItem[];
  stacks: StackItem[];
}

export const useContentStore = create<ContentStore>(() => ({
  experiences,
  works,
  educations,
  awardsCertifications,
  stacks,
}));
