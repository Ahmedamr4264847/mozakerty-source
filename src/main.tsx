import React from 'react';
import { createRoot } from 'react-dom/client';
import { FileRouter } from '@instinct/files';
import { App } from './App';
import './style.css';

// A quiet tab mark: two lines of text on the site's own dark surface, the second in its green.
// It lives in the page rather than as a file so the browser never asks for a missing favicon.
const FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#191d1b"/><rect x="14" y="25" width="36" height="6" rx="3" fill="#f2ede5"/><rect x="14" y="37" width="22" height="6" rx="3" fill="#86cfab"/></svg>';
const icon = document.createElement('link');
icon.rel = 'icon';
icon.type = 'image/svg+xml';
icon.href = 'data:image/svg+xml,' + encodeURIComponent(FAVICON);
document.head.appendChild(icon);

createRoot(document.getElementById('root')!).render(<FileRouter><App /></FileRouter>);
