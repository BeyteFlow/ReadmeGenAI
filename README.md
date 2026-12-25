# ReadmeGenAI

[Dansk dokumentation](README.da.md)

Paste a GitHub repository URL to draft a README from its repository metadata and root-level file names. Review the rendered Markdown, then copy or download it.

**Current release:** [v2.0.0](https://github.com/BeyteFlow/ReadmeGenAI/releases/tag/v2.0.0)

<p>
  <img src="https://img.shields.io/github/stars/BeyteFlow/ReadmeGenAI?style=for-the-badge" alt="GitHub stars">
  <img src="https://img.shields.io/github/forks/BeyteFlow/ReadmeGenAI?style=for-the-badge" alt="GitHub forks">
  <img src="https://img.shields.io/github/issues/BeyteFlow/ReadmeGenAI?style=for-the-badge" alt="GitHub issues">
  <img src="https://img.shields.io/github/license/BeyteFlow/ReadmeGenAI?style=for-the-badge" alt="GitHub license">
  <img src="https://img.shields.io/github/actions/workflow/status/BeyteFlow/ReadmeGenAI/ci.yml?style=for-the-badge&label=Build" alt="Build status">
  <img src="https://img.shields.io/github/issues-pr/BeyteFlow/ReadmeGenAI?style=for-the-badge" alt="Open pull requests">
</p>

## Key Features

- Uses GitHub metadata and root-level file names to identify the repository and infer common stack markers.
- Lets you choose from 12 output languages: English, Danish, Spanish, French, German, Chinese, Japanese, Korean, Portuguese, Russian, Arabic, and Turkish.
- Shows a live Markdown preview with GitHub Flavored Markdown rendering, including tables.
- Lets you copy or download the generated `README.md`.
- Keeps generation history in the current browser using local storage.
- Supports private repositories through GitHub OAuth, with a separate consent step before repository details are sent for generation.

AI-generated documentation can be inaccurate. Review commands, dependencies, licenses, and other project-specific claims before publishing it.

<p>
  <img src="assets/mainpage.png" alt="ReadmeGenAI home page in the neo-brutalist dark theme" width="600"/>
  <br><br>
  <img src="assets/feature-page.png" alt="ReadmeGenAI features page with numbered capability cards" width="600"/>
  <br><br>
  <img src="assets/generate-page.png" alt="ReadmeGenAI generate page with the repository search bar and terminal mockup" width="600"/>
  <br><br>
  <img src="assets/docs-page.png" alt="ReadmeGenAI documentation page with the quick start steps" width="600"/>
</p>

## Design

The interface uses a dark neo-brutalist design system built around ink, paper, lime, and orange tokens. Motion is CSS-based and respects the user's reduced-motion preference.

## Tech Stack

| Technology              | Purpose                                                 |
| ----------------------- | ------------------------------------------------------- |
| Node.js                 | JavaScript runtime                                      |
| TypeScript              | Application language                                    |
| React 19                | UI library                                              |
| Next.js 16              | App framework and routing                               |
| Tailwind CSS 4          | Utility-first styling                                   |
| PostCSS                 | Runs the Tailwind CSS PostCSS plugin pipeline           |
| Geist                   | Sans and monospace fonts loaded with Next.js            |
| lucide-react            | Interface icons                                         |
| next-auth               | GitHub OAuth and sessions                               |
| octokit                 | GitHub repository metadata and tree access              |
| `@google/generative-ai` | Gemini README generation                                |
| react-markdown          | Markdown preview, with GitHub Flavored Markdown support |
| ESLint, Vitest          | Linting and tests                                       |

## Directory Structure

```text
ReadmeGenAI/
├── assets/                 # README screenshots
├── public/                 # Static assets
├── src/
│   ├── app/                # Pages and API routes
│   ├── components/
│   │   ├── docs/
│   │   ├── Generator/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── constants/
│   ├── lib/
│   ├── types/
│   └── __tmp__/            # Vitest test files
├── README.da.md
├── README.md
├── package.json
└── ...
```

## Local Setup

Requirements: Node.js and npm.

```bash
git clone https://github.com/BeyteFlow/ReadmeGenAI.git
cd ReadmeGenAI
npm ci
```

Create `.env.local` in the project root:

```dotenv
GITHUB_CLIENT_ID=your_github_oauth_client_id
GITHUB_CLIENT_SECRET=your_github_oauth_client_secret
NEXTAUTH_SECRET=your_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Set your GitHub OAuth app callback URL to `http://localhost:3000/api/auth/callback/github`. Keep `.env.local` and its values out of version control. `NEXT_PUBLIC_SITE_URL` is optional and defaults to the deployed site URL.

Start the development server and open [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

Generating a README requires a Gemini API key. GitHub OAuth is used when accessing private repositories.

## Contributing and License

Contributions are welcome. Fork the repository, create a branch, and open a pull request against `main`. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

ReadmeGenAI is released under the [MIT License](LICENSE).
