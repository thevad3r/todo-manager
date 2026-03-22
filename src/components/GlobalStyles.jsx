import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --bg-color: #ffffff;
    --text-color: #111111;
  }

  [data-theme="dark"] {
    --bg-color: #1a1a1a;
    --text-color: #f0f0f0;
  }

  body {
    background-color: var(--bg-color);
    color: var(--text-color);
    transition: background-color 0.3s, color 0.3s;
  }
`;