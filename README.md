# sosialhjelp-driftsmeldinger

Tjenesten oppretter og viser driftsmeldinger for digitale tjenester for økonomisk sosialhjelp.

## Lokal utvikling

Du trenger Node.js, pnpm og Docker. Prosjektet bruker pnpm-versjonen i `package.json`.

```bash
pnpm install
docker compose up -d
NEXT_PUBLIC_OVERRIDE_ROLE=admin pnpm dev
```

Åpne [driftsmeldinger på localhost](http://localhost:3005/sosialhjelp/driftsmeldinger). Kjør migreringene ved å åpne [isReady](http://localhost:3005/sosialhjelp/driftsmeldinger/api/internal/isReady) etter at utviklingsserveren har startet. Rolleoverstyringen gjelder ikke i produksjon.

Kjør testene med `pnpm test`. Testene som bruker databasen, krever at den lokale Postgres-containeren kjører.

## API

- `GET /sosialhjelp/driftsmeldinger/api/status?audience=soknad` returnerer aktive meldinger. Verdier for `audience` er `soknad`, `innsyn` og `modia`.
- API-dokumentasjonen er tilgjengelig på `/sosialhjelp/driftsmeldinger/api-doc`.

## Kontakt

Team Digisos ved Nav vedlikeholder tjenesten. Se [CODEOWNERS](CODEOWNERS) for GitHub-teamet.

Koden er lisensiert under [MIT-lisensen](LICENSE).
