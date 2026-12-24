import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { PreviewApp } from './preview/PreviewApp';
import { UpdateBar } from './ui/UpdateBar';
import { registerServiceWorker } from './pwa/registerServiceWorker';
import './eco/tokens.css';
import './styles.css';
import './look.css';

const container = document.getElementById('root');
if (!container) throw new Error('No #root element found in index.html.');

/**
 * The preview harness renders screens from fixtures without signing in.
 * `import.meta.env.DEV` is a compile-time constant, so production builds drop it.
 */
const previewing = import.meta.env.DEV && window.location.hash.startsWith('#/preview');

createRoot(container).render(<StrictMode>{previewing ? <PreviewApp /> : <><App /><UpdateBar /></>}</StrictMode>);

registerServiceWorker();
