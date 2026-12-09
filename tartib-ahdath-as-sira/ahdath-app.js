import { makeFavsApp } from '../lib/favs-app.js';

// ahdath.json is rebuilt by scripts/fetch_hekam.py 131 ahdath (kalemtayeb.com/hekam/section/131).
makeFavsApp('ahdath-app', { app: 'ahdath', urls: ['/api/ahdath/ahdath.json'] });
