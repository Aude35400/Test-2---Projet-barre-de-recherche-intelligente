import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { ChatInterface } from './components/ChatInterface';
import { FormationRecommendations } from './components/FormationRecommendations';
import { FormationSummary } from './components/FormationSummary';
import { BookOpen, GraduationCap } from 'lucide-react';

export default function App() {
  const [messages, setMessages] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);

  const handleSearch = (query: string) => {
    // Ajouter le message de l'utilisateur
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: query,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);

    // Simuler une réponse de l'IA
    setTimeout(() => {
      const response = generateResponse(query);
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: response.message,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      
      if (response.recommendations) {
        setRecommendations(response.recommendations);
      }
      
      if (response.summary) {
        setSummary(response.summary);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">LMS Formation Hub</h1>
              <p className="text-sm text-gray-600">Assistant intelligent de formation</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <ChatInterface messages={messages} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {recommendations.length > 0 && (
              <FormationRecommendations formations={recommendations} />
            )}
            
            {summary && (
              <FormationSummary summary={summary} />
            )}

            {/* Suggestions rapides */}
            {messages.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <h3 className="text-gray-900">Suggestions</h3>
                </div>
                <div className="space-y-2">
                  {[
                    "Comment gérer les réclamations clients ?",
                    "Formation sur les nouveaux produits",
                    "Techniques de vente en magasin",
                    "Sécurité et hygiène"
                  ].map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(suggestion)}
                      className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-gray-200 transition-colors text-sm text-gray-700"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Fonction pour générer une réponse intelligente
function generateResponse(query: string) {
  const queryLower = query.toLowerCase();
  
  // Détection d'intention : recommandation de formation
  if (
    queryLower.includes('formation') ||
    queryLower.includes('apprendre') ||
    queryLower.includes('comment') ||
    queryLower.includes('vente') ||
    queryLower.includes('client') ||
    queryLower.includes('produit')
  ) {
    if (queryLower.includes('client') || queryLower.includes('réclamation')) {
      return {
        message: "J'ai trouvé plusieurs formations pertinentes pour la gestion des clients et des réclamations. Ces modules vous aideront à améliorer votre relation client et à gérer les situations difficiles avec professionnalisme.",
        recommendations: [
          {
            id: 1,
            title: "Gestion des réclamations clients",
            category: "Relation Client",
            duration: "45 min",
            level: "Intermédiaire",
            description: "Apprenez à transformer une réclamation en opportunité",
            progress: 0,
            color: "blue"
          },
          {
            id: 2,
            title: "Communication efficace en magasin",
            category: "Soft Skills",
            duration: "30 min",
            level: "Débutant",
            description: "Techniques de communication pour fidéliser vos clients",
            progress: 0,
            color: "purple"
          },
          {
            id: 3,
            title: "Résolution de conflits",
            category: "Management",
            duration: "60 min",
            level: "Avancé",
            description: "Gérez les situations conflictuelles avec assurance",
            progress: 0,
            color: "green"
          }
        ]
      };
    }
    
    if (queryLower.includes('vente') || queryLower.includes('technique')) {
      return {
        message: "Voici les formations recommandées pour développer vos compétences en techniques de vente. Ces modules couvrent les fondamentaux et les stratégies avancées.",
        recommendations: [
          {
            id: 4,
            title: "Techniques de vente persuasive",
            category: "Vente",
            duration: "50 min",
            level: "Intermédiaire",
            description: "Maîtrisez l'art de la persuasion en point de vente",
            progress: 0,
            color: "orange"
          },
          {
            id: 5,
            title: "Merchandising et mise en rayon",
            category: "Merchandising",
            duration: "40 min",
            level: "Débutant",
            description: "Optimisez vos rayons pour maximiser les ventes",
            progress: 0,
            color: "pink"
          }
        ]
      };
    }
    
    if (queryLower.includes('nouveau') && queryLower.includes('produit')) {
      return {
        message: "J'ai sélectionné les formations sur nos derniers produits. Ces modules vous permettront de maîtriser parfaitement notre nouvelle gamme.",
        recommendations: [
          {
            id: 6,
            title: "Nouvelle gamme Printemps 2025",
            category: "Produits",
            duration: "35 min",
            level: "Débutant",
            description: "Découvrez les caractéristiques de nos nouveaux produits",
            progress: 0,
            color: "teal"
          },
          {
            id: 7,
            title: "Arguments de vente - Nouveautés",
            category: "Vente & Produits",
            duration: "25 min",
            level: "Intermédiaire",
            description: "Les meilleurs arguments pour vendre nos nouveautés",
            progress: 0,
            color: "indigo"
          }
        ]
      };
    }
    
    if (queryLower.includes('sécurité') || queryLower.includes('hygiène')) {
      return {
        message: "La sécurité et l'hygiène sont essentielles. Voici les formations obligatoires et recommandées pour votre point de vente.",
        recommendations: [
          {
            id: 8,
            title: "Hygiène et sécurité alimentaire",
            category: "Sécurité",
            duration: "55 min",
            level: "Obligatoire",
            description: "Formation réglementaire sur l'hygiène alimentaire",
            progress: 0,
            color: "red"
          },
          {
            id: 9,
            title: "Gestes et postures",
            category: "Sécurité",
            duration: "40 min",
            level: "Obligatoire",
            description: "Prévention des troubles musculo-squelettiques",
            progress: 0,
            color: "yellow"
          }
        ]
      };
    }
  }
  
  // Détection d'intention : demande de résumé/topo
  if (
    queryLower.includes('explique') ||
    queryLower.includes('résumé') ||
    queryLower.includes('topo') ||
    queryLower.includes("c'est quoi") ||
    queryLower.includes('quest-ce')
  ) {
    return {
      message: "Voici un résumé des points clés basé sur nos contenus de formation :",
      summary: {
        title: "Gestion des réclamations clients",
        keyPoints: [
          {
            title: "Écoute active",
            description: "Laissez le client s'exprimer sans l'interrompre. Montrez de l'empathie et reformulez sa demande."
          },
          {
            title: "Analyse de la situation",
            description: "Identifiez la nature de la réclamation : produit défectueux, service insatisfaisant, malentendu."
          },
          {
            title: "Proposition de solution",
            description: "Offrez une solution adaptée : remboursement, échange, geste commercial. Assurez-vous que le client soit satisfait."
          },
          {
            title: "Suivi",
            description: "Documentez la réclamation et assurez un suivi pour éviter que le problème se reproduise."
          }
        ],
        relatedFormations: [1, 2]
      }
    };
  }
  
  // Réponse par défaut
  return {
    message: "Je suis votre assistant de formation. Je peux vous aider à trouver les formations adaptées à vos besoins ou vous fournir des résumés sur des sujets spécifiques. N'hésitez pas à me poser des questions sur la gestion client, les techniques de vente, nos produits, ou la sécurité en magasin.",
    recommendations: []
  };
}
