import type { Experience } from "@/types/portfolio";

export const experiences: Experience[] = [
    {
        id: 1,
        company: "Disha",
        role: "Web Developer Intern",
        employmentType: "Internship",
        startDate: "January 2024",
        endDate: "August 2024",
        description:
            "Worked on web development using HTML, CSS, JavaScript, and Bootstrap.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    },
    {
        id: 2,
        company: "Smart Swift",
        role: "Java Developer Intern",
        employmentType: "Internship",
        startDate: "January 2025",
        endDate: "March 2025",
        description:
            "Worked with Java, JDBC, MySQL, REST APIs, Git, and Agile development practices.",
        technologies: ["Java", "JDBC", "MySQL", "REST APIs", "Git"],
    },
    {
        id: 3,
        company: "NullClass",
        role: "MakeMyTrip Project Training",
        employmentType: "Training",
        startDate: "June 2025",
        endDate: "July 2025",
        description:
            "Completed practical project training focused on building a MakeMyTrip-inspired travel application.",
        technologies: ["Next.js", "Spring Boot", "MongoDB", "Redux"],
    },
];