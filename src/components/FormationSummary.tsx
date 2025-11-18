import { Lightbulb, CheckCircle2 } from 'lucide-react';

interface SummaryPoint {
  title: string;
  description: string;
}

interface Summary {
  title: string;
  keyPoints: SummaryPoint[];
  relatedFormations?: number[];
}

interface FormationSummaryProps {
  summary: Summary;
}

export function FormationSummary({ summary }: FormationSummaryProps) {
  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-sm border border-orange-200 overflow-hidden">
      <div className="p-4 border-b border-orange-200 bg-white/50">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-orange-600" />
          <h3 className="text-gray-900">Résumé de formation</h3>
        </div>
      </div>
      
      <div className="p-4">
        <h4 className="text-gray-900 mb-4">{summary.title}</h4>
        
        <div className="space-y-3">
          {summary.keyPoints.map((point, index) => (
            <div key={index} className="bg-white rounded-lg p-3 border border-orange-100">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-900 mb-1">{point.title}</p>
                  <p className="text-sm text-gray-600">{point.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {summary.relatedFormations && summary.relatedFormations.length > 0 && (
          <div className="mt-4 p-3 bg-white/70 rounded-lg border border-orange-100">
            <p className="text-sm text-gray-700">
              💡 Ce résumé est extrait de nos formations. Pour en savoir plus, 
              consultez les modules recommandés ci-dessus.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
