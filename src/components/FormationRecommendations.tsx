import { Clock, Award, BookOpen, ArrowRight } from 'lucide-react';

interface Formation {
  id: number;
  title: string;
  category: string;
  duration: string;
  level: string;
  description: string;
  progress: number;
  color: string;
}

interface FormationRecommendationsProps {
  formations: Formation[];
}

export function FormationRecommendations({ formations }: FormationRecommendationsProps) {
  const colorClasses: Record<string, string> = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
    pink: 'from-pink-500 to-pink-600',
    teal: 'from-teal-500 to-teal-600',
    indigo: 'from-indigo-500 to-indigo-600',
    red: 'from-red-500 to-red-600',
    yellow: 'from-yellow-500 to-yellow-600'
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          <h3 className="text-gray-900">Formations recommandées</h3>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        {formations.map((formation) => (
          <div
            key={formation.id}
            className="group relative overflow-hidden rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer bg-white"
          >
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${colorClasses[formation.color]}`} />
            
            <div className="p-4 pl-5">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-gray-900 group-hover:text-blue-600 transition-colors">
                  {formation.title}
                </h4>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </div>
              
              <p className="text-sm text-gray-600 mb-3">
                {formation.description}
              </p>
              
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="px-2 py-1 bg-gray-100 rounded">
                  {formation.category}
                </span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formation.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  {formation.level}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
