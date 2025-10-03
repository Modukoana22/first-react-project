import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root {
    --color-bg: #121212;      /* charcoal black */
    --color-primary: #e50914; /* modern red */
    --color-text: #ffffff;    /* white */
    --color-muted: #b3b3b3;   /* light gray for secondary text */
    --color-dark: #000000;    /* true black */
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: var(--color-bg);
    color: var(--color-text);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  button {
    cursor: pointer;
    border: none;
    outline: none;
  }

  input, button {
    font-family: inherit;
  }
`;
