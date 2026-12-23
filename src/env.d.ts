/// <reference types="astro/client" />

declare namespace astroHTML.JSX {
  interface HTMLAttributes {
    focusgroup?: string;
    focusgroupstart?: boolean;
  }

  interface InputHTMLAttributes {
    focusgroupstart?: boolean;
  }
}
