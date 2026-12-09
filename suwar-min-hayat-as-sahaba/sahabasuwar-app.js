import { makeFavsApp } from '../lib/favs-app.js';

// suwar.json is rebuilt by scripts/fetch_suwar.py (kalemtayeb.com/safahat/sub/3474); ?t= opens a Companion's story.
makeFavsApp('sahabasuwar-app', { app: 'sahabasuwar', urls: ['/api/suwar/suwar.json'] });
