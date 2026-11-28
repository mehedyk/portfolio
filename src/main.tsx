import { createRoot } from 'react-dom/client';
// Self-hosted fonts: Bricolage Grotesque (headings), Fraunces (serif accents), Geist (body), JetBrains Mono (code bits).
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource-variable/jetbrains-mono';
import App from './App.tsx';
import './index.css';
import { printGreeting } from './lib/greeting';
import { installGuard } from './lib/guard';

printGreeting();
installGuard();
createRoot(document.getElementById('root')!).render(<App />);
