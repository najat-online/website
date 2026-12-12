import { makeFavsApp } from '../lib/favs-app.js';

// sabr.json is rebuilt by scripts/fetch_favs.py (kalemtayeb.com/favs/49); the practical part (muhasaba.me) lives apart.
makeFavsApp('sabr-app', { app: 'sabr', urls: ['/api/sabr/sabr.json', '/api/sabr/practice.json'] });
