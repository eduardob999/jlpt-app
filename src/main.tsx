import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { PreviewApp } from './preview/PreviewApp';
import { UpdateBar } from './ui/UpdateBar';
import { registerServiceWorker } from './pwa/registerServiceWorker';
import { Crash } from './eco/Crash';
import { watchFaults } from './eco/faults';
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

watchFaults('jlpt');
createRoot(container).render(<StrictMode><Crash>{previewing ? <PreviewApp /> : <><App /><UpdateBar /></>}</Crash></StrictMode>);

registerServiceWorker();
