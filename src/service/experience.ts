export type WorkExperience = {
    role: string;
    company: string;
    period: string;
    location?: string;
    summary?: string;
    highlights?: string[];
};

export const workExperience: WorkExperience[] = [
    {
        role: "Part-Time Embedded Software Engineer",
        company: "Axis Communication",
        period: "Aug 2026 - Present",
        location: "Linköping, Sweden",
        summary: "Continue developing and maintaining embedded software for camera and lighting systems.",
        highlights: [
            "Own development tasks from implementation and debugging through testing, verification, and code review.",
            "Collaborate with the Embedded Systems team in an Agile environment using Jira and Git-based workflows."
        ]
    },
    {
        role: "Summer Intern - Embedded Software Engineering",
        company: "Axis Communication",
        period: "Jun 2026 - Aug 2026",
        location: "Linköping, Sweden",
        summary: "Developed embedded software features for camera and lighting systems as part of the Embedded Systems team.",
        highlights: [
            "Implemented and maintained low-level C software in Yocto-based embedded Linux environments, including custom system services.",
            "Extended backend services and developed user interfaces using TypeScript and React.",
            "Worked with Jira and Agile development processes, following code review, testing, and verification practices.",
            "Created technical documentation to support future development."
        ]
    }
];
