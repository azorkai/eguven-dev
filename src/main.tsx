import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './index.css';
import App from './App.tsx';

/* The server already rendered this page (src/entry-server.tsx); React attaches
   to that markup instead of drawing it again. */
hydrateRoot(
    document.getElementById('root')!,
    <StrictMode>
        <App path={window.location.pathname} />
    </StrictMode>,
);
