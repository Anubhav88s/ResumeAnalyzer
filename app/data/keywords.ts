/**
 * Interface defining a group of keywords for a specific role.
 */
export interface KeywordGroup {
    role: string;
    keywords: string[];
}

/**
 * Dummy data for keywords.
 * Lists high-impact keywords for various roles to help with ATS optimization.
 */
export const keywords: KeywordGroup[] = [
    {
        role: 'Full Stack Developer',
        keywords: [
            'React', 'Node.js', 'TypeScript', 'GraphQL', 'REST API', 'Docker', 'AWS', 'CI/CD',
            'Microservices', 'System Design', 'Scalability', 'Agile', 'Git', 'Testing', 'Redux'
        ]
    },
    {
        role: 'Frontend Developer',
        keywords: [
            'React', 'Vue.js', 'Angular', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Responsive Design',
            'Web Performance', 'Accessibility', 'Figma', 'State Management', 'Next.js', 'Tailwind CSS'
        ]
    },
    {
        role: 'Backend Developer',
        keywords: [
            'Node.js', 'Python', 'Java', 'Go', 'SQL', 'NoSQL', 'MongoDB', 'PostgreSQL', 'Redis',
            'API Design', 'Authentication', 'Security', 'Docker', 'Kubernetes', 'Cloud Computing'
        ]
    },
    {
        role: 'AI/ML Engineer',
        keywords: [
            'Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Deep Learning', 'Neural Networks',
            'NLP', 'Computer Vision', 'Data Preprocessing', 'Model Deployment', 'MLOps', 'Pandas'
        ]
    },
    {
        role: 'Data Scientist',
        keywords: [
            'Python', 'R', 'SQL', 'Machine Learning', 'Statistical Analysis', 'Data Visualization',
            'Tableau', 'Power BI', 'Big Data', 'Spark', 'Hadoop', 'A/B Testing', 'Predictive Modeling'
        ]
    },
    {
        role: 'DevOps Engineer',
        keywords: [
            'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'Terraform',
            'Ansible', 'Linux', 'Bash Scripting', 'Monitoring', 'Prometheus', 'Grafana', 'Security'
        ]
    },
    {
        role: 'Product Manager',
        keywords: [
            'Product Strategy', 'Roadmap', 'Agile', 'Scrum', 'User Research', 'Data Analysis',
            'Stakeholder Management', 'Jira', 'A/B Testing', 'Go-to-Market', 'KPIs', 'UX Design'
        ]
    },
    {
        role: 'Data Analyst',
        keywords: [
            'SQL', 'Excel', 'Tableau', 'Power BI', 'Python', 'R', 'Data Cleaning', 'Data Visualization',
            'Reporting', 'Statistical Analysis', 'Business Intelligence', 'Dashboards'
        ]
    }
];

/**
 * Helper function to get recommended keywords for a role.
 * 
 * @param role - The user's role.
 * @returns An array of keyword strings.
 */
export const getRecommendedKeywords = (role: string): string[] => {
    if (!role) return [];

    const normalizedRole = role.toLowerCase().trim().replace('fullstack', 'full stack');

    // Find exact or partial match for the role in our keyword groups
    const match = keywords.find(group => {
        const groupRole = group.role.toLowerCase();
        return groupRole === normalizedRole ||
            groupRole.includes(normalizedRole) ||
            normalizedRole.includes(groupRole);
    });

    return match ? match.keywords : [];
};
