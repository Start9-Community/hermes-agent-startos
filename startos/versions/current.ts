import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.18:0',
  releaseNotes: {
    en_US: `Updated Hermes Agent to 1.0.7.

**Security**

- Fixes a critical vulnerability in the bundled Node.js (CVE-2026-143945) that could cause a crash or allow code execution when Node.js parses untrusted JSON. Also includes the fixes from the December 9, 2026 Node.js security release.

**Fixes**

- Large inline images are shrunk, and the session is no longer reset when a provider rejects an oversized request.
- Gateway timeout messages say what didn't answer.

Full upstream release notes: [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
    es_ES: `Actualiza Hermes Agent a 1.0.7.

**Seguridad**

- Corrige una vulnerabilidad crítica en el Node.js incluido (CVE-2026-143945) que podía provocar un fallo o permitir la ejecución de código al analizar datos JSON no confiables. Incluye también las correcciones de la versión de seguridad de Node.js del 9 de diciembre de 2026.

**Correcciones**

- Las imágenes grandes insertadas se reducen y la sesión ya no se reinicia cuando un proveedor rechaza una solicitud demasiado grande.
- Los mensajes de tiempo de espera del gateway indican qué no respondió.

Notas completas de upstream: [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
    de_DE: `Aktualisiert Hermes Agent auf 1.0.7.

**Sicherheit**

- Behebt eine kritische Schwachstelle im mitgelieferten Node.js (CVE-2026-143945), die beim Verarbeiten nicht vertrauenswürdiger JSON-Daten zu einem Absturz führen oder die Ausführung von Code ermöglichen konnte. Enthält außerdem die Korrekturen des Node.js-Sicherheitsreleases vom 9. Dezember 2026.

**Fehlerbehebungen**

- Große eingebettete Bilder werden verkleinert, und die Sitzung wird nicht mehr zurückgesetzt, wenn ein Anbieter eine zu große Anfrage ablehnt.
- Zeitüberschreitungsmeldungen des Gateways nennen, was nicht geantwortet hat.

Vollständige Upstream-Versionshinweise: [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
    pl_PL: `Aktualizuje Hermes Agent do wersji 1.0.7.

**Bezpieczeństwo**

- Naprawia krytyczną lukę w dołączonym Node.js (CVE-2026-143945), która podczas przetwarzania niezaufanych danych JSON mogła spowodować awarię lub umożliwić wykonanie kodu. Zawiera też poprawki z wydania bezpieczeństwa Node.js z 9 grudnia 2026 r.

**Poprawki**

- Duże obrazy wstawiane w treść są zmniejszane, a sesja nie jest już resetowana, gdy dostawca odrzuci zbyt duże żądanie.
- Komunikaty o przekroczeniu czasu bramy wskazują, co nie odpowiedziało.

Pełne informacje o wydaniach upstream: [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
    fr_FR: `Mise à jour de Hermes Agent vers la version 1.0.7.

**Sécurité**

- Corrige une faille critique du Node.js intégré (CVE-2026-143945) qui pouvait provoquer un plantage ou permettre l’exécution de code lors de l’analyse de données JSON non fiables. Inclut aussi les correctifs de la version de sécurité de Node.js du 9 décembre 2026.

**Corrections**

- Les grandes images intégrées sont réduites, et la session n’est plus réinitialisée lorsqu’un fournisseur refuse une requête trop volumineuse.
- Les messages d’expiration du gateway indiquent ce qui n’a pas répondu.

Notes de version complètes en amont : [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
