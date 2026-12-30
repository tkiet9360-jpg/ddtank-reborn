# Vietnamese localization (vi-VN)

This branch starts the Vietnamese build without changing the original Gunny 4.1 gameplay or the `main` branch.

## Phase 1 — server and database fallback

- `apps/game/data/Language-vn.txt` is the existing Vietnamese server-message catalog. The game server now uses it by default.
- `DEFAULT_LANG=vi-VN` selects the original Vietnamese values in the game database instead of applying the Portuguese overlay.
- API-generated game template XML uses the same `DEFAULT_LANG` value, so it does not silently replace those database values with PT-BR.
- To test another locale, set the same `DEFAULT_LANG` in both `apps/game/.env` and `apps/api/.env`. Set `LANGUAGE_FILE` in `apps/game/.env` if the server-message catalog is stored at a different path.

## Remaining work — do not call the game fully translated yet

The client and site still contain Portuguese/English layers:

1. `apps/api/assets/flash/ui/vietnam/language.txt` is currently PT-BR despite the legacy `vietnam` folder name. It must be translated to Vietnamese while preserving every key, placeholder (`{0}`, `{1}`), and HTML tag.
2. `apps/web/src/i18n.ts` and the admin UI need a real `vi-VN` locale and a language selector.
3. Text baked into SWF images, static SWF TextFields, and XML overlays needs a separate audit and visual review.
4. The current DB seed already contains Vietnamese source values, but all DB text tables need a coverage audit before the Vietnamese build can be considered complete.

## Safety rules

- Keep the original 4.1 gameplay, packet protocol, physics, and database schema unchanged during localization.
- Do not edit `vendor/` source files. Use overlays and locale dictionaries.
- Never replace a translation if it changes placeholders, markup, key names, or formatting tokens.
- Keep all work on `feature/vietnamese-localization` until the game passes build and in-game checks.
