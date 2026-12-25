# ReadmeGenAI

[English documentation](README.md)

Indsæt en GitHub-projektadresse for at få et README-udkast baseret på projektets metadata og filnavne i rodmappen. Gennemgå den viste Markdown, og kopiér eller hent den derefter.

**Aktuel udgivelse:** [v2.0.0](https://github.com/BeyteFlow/ReadmeGenAI/releases/tag/v2.0.0)

## Funktioner

- Bruger GitHub-metadata og filnavne fra rodmappen til at identificere projektet og genkende centrale dele af dets teknologistak.
- Lader dig vælge mellem 12 outputsprog: engelsk, dansk, spansk, fransk, tysk, kinesisk, japansk, koreansk, portugisisk, russisk, arabisk og tyrkisk.
- Viser en løbende Markdown-forhåndsvisning med understøttelse af GitHub Flavored Markdown, herunder tabeller.
- Lader dig kopiere eller hente den genererede `README.md`.
- Gemmer tidligere genereringer i den aktuelle browser via lokalt browserlager.
- Understøtter private projekter via GitHub OAuth. En særskilt samtykkebekræftelse vises, før projektoplysninger sendes til generering.

AI-genereret dokumentation kan være unøjagtig. Gennemgå kommandoer, afhængigheder, licenser og andre projektspecifikke påstande, før du offentliggør den.

<p>
  <img src="assets/mainpage.png" alt="ReadmeGenAI-forsiden i det mørke neo-brutalistiske tema" width="600"/>
  <br><br>
  <img src="assets/feature-page.png" alt="ReadmeGenAI-funktionsside med nummererede funktionskort" width="600"/>
  <br><br>
  <img src="assets/generate-page.png" alt="ReadmeGenAI-genereringsside med søgefelt og terminalmockup" width="600"/>
  <br><br>
  <img src="assets/docs-page.png" alt="ReadmeGenAI-dokumentationsside med hurtigstartens trin" width="600"/>
</p>

## Design

Grænsefladen bruger et mørkt neo-brutalistisk designsystem med farvetokens for ink, paper, lime og orange. Animationer er lavet med CSS og følger brugerens indstilling for reduceret bevægelse.

## Teknologistak

| Teknologi               | Formål                                                                  |
| ----------------------- | ----------------------------------------------------------------------- |
| Node.js                 | JavaScript-runtime                                                      |
| TypeScript              | Applikationens programmeringssprog                                      |
| React 19                | UI-bibliotek                                                            |
| Next.js 16              | Applikationsframework og routing                                        |
| Tailwind CSS 4          | Utility-baseret styling                                                 |
| PostCSS                 | Kører Tailwind CSS' PostCSS-pluginpipeline                              |
| Geist                   | Sans- og monospace-skrifttyper indlæst med Next.js                      |
| lucide-react            | Ikoner i brugergrænsefladen                                             |
| next-auth               | GitHub OAuth og sessioner                                               |
| octokit                 | Adgang til GitHub-projektmetadata og filtræ                             |
| `@google/generative-ai` | README-generering med Gemini                                            |
| react-markdown          | Markdown-forhåndsvisning med understøttelse af GitHub Flavored Markdown |
| ESLint, Vitest          | Linting og tests                                                        |

## Mappestruktur

```text
ReadmeGenAI/
├── assets/                 # Skærmbilleder til README-filerne
├── public/                 # Statiske filer
├── src/
│   ├── app/                # Sider og API-ruter
│   ├── components/
│   │   ├── docs/
│   │   ├── Generator/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── constants/
│   ├── lib/
│   ├── types/
│   └── __tmp__/            # Vitest-testfiler
├── README.da.md
├── README.md
├── package.json
└── ...
```

## Lokal opsætning

Krav: Node.js og npm.

```bash
git clone https://github.com/BeyteFlow/ReadmeGenAI.git
cd ReadmeGenAI
npm ci
```

Opret `.env.local` i projektets rodmappe:

```dotenv
GITHUB_CLIENT_ID=dit_github_oauth_client_id
GITHUB_CLIENT_SECRET=dit_github_oauth_client_secret
NEXTAUTH_SECRET=din_lange_tilfældige_hemmelighed
GEMINI_API_KEY=din_gemini_api_nøgle
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Indstil callback-adressen for din GitHub OAuth-app til `http://localhost:3000/api/auth/callback/github`. Læg ikke `.env.local` eller værdierne derfra i versionsstyring. `NEXT_PUBLIC_SITE_URL` er valgfri og bruger som standard den udrullede sides adresse.

Start udviklingsserveren, og åbn [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

README-generering kræver en Gemini API-nøgle. GitHub OAuth bruges ved adgang til private projekter.

## Bidrag og licens

Bidrag er velkomne. Fork projektet, opret en gren, og send en pull request mod `main`. Følg venligst [adfærdskodekset](CODE_OF_CONDUCT.md).

ReadmeGenAI udgives under [MIT-licensen](LICENSE).
