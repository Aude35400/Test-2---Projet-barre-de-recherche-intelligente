# LMS Formation Hub - Assistant IA

Barre de recherche intelligente pour plateforme LMS, combinant chatbot et assistant IA pour recommander des formations et générer des résumés pédagogiques.

## 🚀 Fonctionnalités

- **Recherche intelligente en langage naturel** : Posez vos questions comme vous parleriez
- **Recommandations de formations personnalisées** : L'IA suggère les meilleures formations selon vos besoins
- **Génération de résumés** : Obtenez des topos de formation rapides basés sur le contenu du LMS
- **Interface conversationnelle** : Chat interactif avec historique des échanges
- **Design moderne et responsive** : Interface adaptée desktop et mobile

## 📋 Prérequis

- Node.js 18+ 
- npm ou yarn

## 🛠️ Installation

1. **Cloner le repository**
```bash
git clone <votre-repo-url>
cd lms-ai-search
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer en développement**
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 🏗️ Build pour production

```bash
npm run build
```

Les fichiers de production seront dans le dossier `dist/`

## 🚢 Déploiement sur Vercel

### Via l'interface Vercel

1. Créez un compte sur [Vercel](https://vercel.com)
2. Connectez votre repository GitHub
3. Vercel détectera automatiquement le projet Vite
4. Cliquez sur "Deploy"

### Via la CLI Vercel

```bash
npm install -g vercel
vercel
```

## 📁 Structure du projet

```
lms-ai-search/
├── src/
│   ├── components/
│   │   ├── SearchBar.tsx          # Barre de recherche IA
│   │   ├── ChatInterface.tsx       # Interface de chat
│   │   ├── FormationRecommendations.tsx  # Affichage des formations
│   │   └── FormationSummary.tsx    # Résumés de formation
│   ├── styles/
│   │   └── globals.css            # Styles globaux Tailwind
│   ├── App.tsx                    # Composant principal
│   └── main.tsx                   # Point d'entrée
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Technologies utilisées

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS 4** - Framework CSS
- **Lucide React** - Icônes

## 🔧 Personnalisation

### Modifier les formations

Éditez la fonction `generateResponse()` dans `/src/App.tsx` pour ajouter vos propres formations et catégories.

### Connecter à un vrai backend

Pour connecter à votre LMS réel :

1. Remplacez les données mock par des appels API
2. Intégrez avec Supabase, Firebase ou votre backend
3. Ajoutez l'authentification si nécessaire

### Intégration d'une vraie IA

Pour utiliser une vraie IA (OpenAI, Anthropic, etc.) :

1. Ajoutez les variables d'environnement dans `.env`
2. Créez une API route ou utilisez des Edge Functions
3. Remplacez la logique de `generateResponse()`

## 📝 License

MIT

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📧 Support

Pour toute question ou problème, ouvrez une issue sur GitHub.
