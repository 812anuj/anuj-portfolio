export type NavLinks = {
    label: string;
    href: string;
};

export interface StatItem {
    value: string;
    label: string;
}

export type SkillCategory =
    | "Languages"
    | "Frontend"
    | "Backend"
    | "AI & Data"
    | "Tools & Databases";

export interface Skill {
    name: string;
    category: SkillCategory;
    description?: string;
}

export type ProjectCategory =
    | "AI / ML"
    | "Full Stack"
    | "Web Development";

export interface Project {
    id: number;
    title: string;
    description: string;
    category: ProjectCategory;
    technologies: string[];
    githubUrl: string;
    liveUrl?: string;
    featured: boolean;
}

export interface Certification {
    id: number;
    name: string;
    issuer: string;
    issuedDate: string;
    credentialId?: string;
    credentialUrl?: string;
}

export interface Experience {
    id: number;
    company: string;
    role: string;
    employmentType: "Internship" | "Training";
    startDate: string;
    endDate: string;
    description: string;
    technologies: string[];
}

