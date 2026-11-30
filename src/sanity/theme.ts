import { buildLegacyTheme } from "sanity";

const props = {
  "--dz-white": "#FFFFFF",
  "--dz-ink": "#1A2420",
  "--dz-muted": "#55615C",
  "--dz-green": "#174734",
  "--dz-green-light": "#205C44",
  "--dz-orange": "#FE5000",
  "--dz-red": "#B91C1C",
};

/**
 * Officieel Democratisch Zaanstad kleurenthema voor Sanity Studio.
 * Volgt HUISSTIJL.md: DZ Groen (#174734) als primaire kleur, DZ Oranje (#FE5000) als focus/accent.
 */
export const dzStudioTheme = buildLegacyTheme({
  "--black": props["--dz-ink"],
  "--white": props["--dz-white"],

  "--gray": props["--dz-muted"],
  "--gray-base": props["--dz-muted"],

  "--component-bg": props["--dz-white"],
  "--component-text-color": props["--dz-ink"],

  "--brand-primary": props["--dz-green"],

  "--default-button-color": props["--dz-muted"],
  "--default-button-primary-color": props["--dz-green"],
  "--default-button-success-color": props["--dz-green-light"],
  "--default-button-warning-color": props["--dz-orange"],
  "--default-button-danger-color": props["--dz-red"],

  "--state-info-color": props["--dz-green"],
  "--state-success-color": props["--dz-green-light"],
  "--state-warning-color": props["--dz-orange"],
  "--state-danger-color": props["--dz-red"],

  "--main-navigation-color": props["--dz-white"],
  "--main-navigation-color--inverted": props["--dz-ink"],

  "--focus-color": props["--dz-orange"],
});

/**
 * Zorgt dat Sanity Studio dezelfde Google Sans / Google Sans Flex typografie gebruikt als de website.
 */
export const STUDIO_FONT_CSS = `
  [data-ui="StudioLayout"],
  [data-ui="StudioLayout"] button,
  [data-ui="StudioLayout"] input,
  [data-ui="StudioLayout"] textarea,
  [data-ui="StudioLayout"] select {
    font-family: var(--font-google-sans), ui-sans-serif, system-ui, -apple-system, sans-serif !important;
  }

  [data-ui="StudioLayout"] h1,
  [data-ui="StudioLayout"] h2,
  [data-ui="StudioLayout"] h3,
  [data-ui="StudioLayout"] [data-ui="Heading"] {
    font-family: var(--font-google-sans-flex), var(--font-google-sans), ui-sans-serif, system-ui, sans-serif !important;
    letter-spacing: -0.015em;
  }

  [data-ui="StudioLayout"] code,
  [data-ui="StudioLayout"] pre {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
  }
`;
