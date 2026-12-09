import { makeFavsApp } from '../lib/favs-app.js';

// qulub.json is rebuilt by scripts/fetch_qulub.py (kalemtayeb.com/safahat/section/86).
makeFavsApp('qulub-app', { app: 'qulub', urls: ['/api/qulub/qulub.json'] });
