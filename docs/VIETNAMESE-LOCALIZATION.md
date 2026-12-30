# Vietnamese localization (vi-VN)

This branch starts the Vietnamese build without changing the original Gunny 4.1 gameplay or the `main` branch.

## Phase 1 — server and database fallback

- `apps/game/data/Language-vn.txt` is the existing Vietnamese server-message catalog. The game server now uses it by default.
- `DEFAULT_LANG=vi-VN` selects the original Vietnamese values in the game database instead of applying the Portuguese overlay.
- API-generated game template XML uses the same `DEFAULT_LANG` value, so it does not silently replace those database values with PT-BR.
- To test another locale, set the same `DEFAULT_LANG` in both `apps/game/.env` and `apps/api/.env`. Set `LANGUAGE_FILE` in `apps/game/.env` if the server-message catalog is stored at a different path.

## Current client, website, and admin status

- Shared React UI now supports a `vi` locale, persists the selected locale, and exposes VI / PT / EN switching.
- Website and admin dictionaries now contain an initial Vietnamese translation layer for navigation, authentication, common actions, dashboards, events, quests, dungeons, items, NPCs, and asset management.
- Untranslated website/admin keys still fall back to the original PT-BR strings. This is an intentional safe fallback, not a claim of complete translation.
- `apps/api/src/lib/i18n-admin.ts` now reads/writes the locale selected by `DEFAULT_LANG` (default `vi-VN`) instead of always using PT-BR.
- Added `data/i18n/vi-VN/client-language.txt` as the Vietnamese source catalog and applied its first 257 reviewed entries to `apps/api/assets/flash/ui/vietnam/language.txt`.
- The client catalog contains 3,520 key/value entries; 3,263 entries remain untranslated. Untranslated entries still retain the previous PT-BR text as a safe fallback, so the game is not fully Vietnamese yet.

## Remaining work — do not call the game fully translated yet

1. Translate all 3,519 client language entries into Vietnamese, preserving keys, placeholders, markup, and formatting tokens.
2. Complete all website/admin dictionary keys; the current Vietnamese dictionaries are partial and use PT-BR fallback.
3. Apply and visually verify the existing Vietnamese static XML overlays under `research/i18n/static-xml-vn/`.
4. Audit and translate text baked into SWF images and static SWF TextFields. Existing Vietnamese audit files under `research/i18n/` are research inputs, not proof that all assets are patched.
5. Audit all database text tables and add reviewed `vi-VN` translation rows where the raw seed is not already Vietnamese.

## Safety rules

- Keep the original 4.1 gameplay, packet protocol, physics, and database schema unchanged during localization.
- Do not edit `vendor/` source files. Use overlays and locale dictionaries.
- Never replace a translation if it changes placeholders, markup, key names, or formatting tokens.
- Keep all work on `feature/vietnamese-localization` until the game passes build and in-game checks.
