import { css } from './lit.js';
import { kit } from './kit.js';

// Shared look of the small calculators (fidya, qada): a form card, a result card, then a <bb-guide>.
// Each app sets --c, its colour. The fields, result lines and big figure come from the shared kit (lib/kit.js),
// so the calculators embedded in guide pages look the same as these.
export const calcStyles = css`
    ${kit}
    :host { display: block; min-height: 100vh; }
    main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
    .intro { color: var(--bb-muted); line-height: 1.7; text-align: center; }
    .note { font-size: .88rem; }
    .form { padding: 16px; display: grid; gap: 12px; }
    .check { display: flex; align-items: center; gap: 10px; }
    .check input { width: 20px; height: 20px; }
    .result { padding: 18px; }
    .due { font-weight: inherit; }
`;
