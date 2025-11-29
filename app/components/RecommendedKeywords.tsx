import { useEffect, useState } from 'react';
import { getRecommendedKeywords } from '~/data/keywords';

interface RecommendedKeywordsProps {
    role: string;
}

const RecommendedKeywords = ({ role }: RecommendedKeywordsProps) => {
    const [keywords, setKeywords] = useState<string[]>([]);

    useEffect(() => {
        const recommended = getRecommendedKeywords(role);
        setKeywords(recommended);
    }, [role]);

    if (keywords.length === 0) {
        return null;
    }

    const copyToClipboard = (keyword: string) => {
        navigator.clipboard.writeText(keyword);
        // Optional: Add a toast notification here
    };

    return (
        <div className="mt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommended Keywords</h3>
            <p className="text-gray-600 mb-4">Include these keywords in your resume to increase your chances of passing ATS filters.</p>
            <div className="flex flex-wrap gap-3">
                {keywords.map((keyword) => (
                    <button
                        key={keyword}
                        onClick={() => copyToClipboard(keyword)}
                        className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-black hover:text-white hover:border-black transition-all cursor-pointer active:scale-95"
                        title="Click to copy"
                    >
                        {keyword}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default RecommendedKeywords;
