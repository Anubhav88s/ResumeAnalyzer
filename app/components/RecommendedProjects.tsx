import { useEffect, useState } from 'react';
import { getRecommendedProjects, type Project } from '~/data/projects';

interface RecommendedProjectsProps {
    role: string;
}

const RecommendedProjects = ({ role }: RecommendedProjectsProps) => {
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        const recommended = getRecommendedProjects(role);
        setProjects(recommended);
    }, [role]);

    if (projects.length === 0) {
        return null;
    }

    return (
        <div className="mt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommended Projects to Build</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((project) => (
                    <div key={project.id} className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <h4 className="text-lg font-bold text-gray-900">{project.title}</h4>
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${project.difficulty === 'Beginner' ? 'bg-green-50 text-green-600' :
                                    project.difficulty === 'Intermediate' ? 'bg-yellow-50 text-yellow-600' :
                                        'bg-red-50 text-red-600'
                                }`}>
                                {project.difficulty}
                            </span>
                        </div>

                        <p className="text-gray-600 mb-4 text-sm">{project.description}</p>

                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecommendedProjects;
