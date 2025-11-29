import { useEffect, useState } from 'react';
import { getRecommendedJobs, type Job } from '~/data/jobs';

interface RecommendedJobsProps {
    role: string;
}

const RecommendedJobs = ({ role }: RecommendedJobsProps) => {
    const [jobs, setJobs] = useState<Job[]>([]);

    useEffect(() => {
        const recommended = getRecommendedJobs(role);
        setJobs(recommended);
    }, [role]);

    if (jobs.length === 0) {
        return (
            <div className="mt-8 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Jobs</h3>
                <p className="text-gray-500">No specific job recommendations found for "{role}". Try searching for broader roles.</p>
            </div>
        );
    }

    return (
        <div className="mt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommended Jobs for You</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.map((job) => (
                    <div key={job.id} className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h4 className="text-lg font-bold text-gray-900">{job.title}</h4>
                                <p className="text-gray-600 font-medium">{job.company}</p>
                            </div>
                            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full">
                                {job.type}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                            <div className="flex items-center gap-1">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {job.location}
                            </div>
                            <div className="flex items-center gap-1">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {job.salary}
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                            <span className="text-xs text-gray-400">Posted {job.postedAt}</span>
                            <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                                Apply Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecommendedJobs;
