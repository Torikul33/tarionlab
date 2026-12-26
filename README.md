# tarionlab
TariON Lab Website

## Arabic draft preview

Arabic translations in `src/locales/ar/draft.json` are incomplete drafts awaiting
human review. Missing translations fall back to English. The draft language
switcher is available in the Astro development server. Production builds exclude
the draft unless `TARION_ARABIC_DRAFT=1` is set; the GitHub Pages workflow sets
it so visitors can try the clearly labelled Arabic draft. Do not present the
draft as approved content. Language selection is stored in the browser when
storage is available.
