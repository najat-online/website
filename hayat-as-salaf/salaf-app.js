import { makeFavsApp } from '../lib/favs-app.js';

// salaf.json is rebuilt by scripts/fetch_hekam.py 143 salaf (kalemtayeb.com/hekam/section/143).
makeFavsApp('salaf-app', { app: 'salaf', urls: ['/api/salaf/salaf.json'] });
