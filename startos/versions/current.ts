import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.18:0',
  releaseNotes: {
    en_US: `Updated Hermes Agent to 1.0.7.

**Security**

- Fixes a critical flaw in the bundled Node.js (CVE-2026-143945) through which anyone able to send data to Hermes could crash it, and in some setups run code in it. Also includes the fixes from the December 9, 2026 Node.js security release.

**Fixes**

- Large inline images are shrunk, and the session is no longer reset when a provider rejects an oversized request.
- Gateway timeout messages say what didn't answer.

Full upstream release notes: [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
    es_ES: `Actualiza Hermes Agent a 1.0.7.

**Seguridad**

- Corrige una vulnerabilidad crítica en el Node.js incluido (CVE-2026-143945) por la que cualquiera que pudiera enviar datos a Hermes podía bloquearlo y, en algunas configuraciones, ejecutar código en él. Incluye también las correcciones de la versión de seguridad de Node.js del 9 de diciembre de 2026.

**Correcciones**

- Las imágenes grandes insertadas se reducen y la sesión ya no se reinicia cuando un proveedor rechaza una solicitud demasiado grande.
- Los mensajes de tiempo de espera del gateway indican qué no respondió.

Notas completas de upstream: [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
    de_DE: `Aktualisiert Hermes Agent auf 1.0.7.

**Sicherheit**

- Behebt eine kritische Schwachstelle im mitgelieferten Node.js (CVE-2026-143945), über die jeder, der Daten an Hermes senden konnte, es zum Absturz bringen und in manchen Konfigurationen Code darin ausführen konnte. Enthält außerdem die Korrekturen des Node.js-Sicherheitsreleases vom 9. Dezember 2026.

**Fehlerbehebungen**

- Große eingebettete Bilder werden verkleinert, und die Sitzung wird nicht mehr zurückgesetzt, wenn ein Anbieter eine zu große Anfrage ablehnt.
- Zeitüberschreitungsmeldungen des Gateways nennen, was nicht geantwortet hat.

Vollständige Upstream-Versionshinweise: [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
    pl_PL: `Aktualizuje Hermes Agent do wersji 1.0.7.

**Bezpieczeństwo**

- Naprawia krytyczną lukę w dołączonym Node.js (CVE-2026-143945), przez którą każdy, kto mógł wysyłać dane do Hermesa, mógł doprowadzić do jego awarii, a w niektórych konfiguracjach uruchomić w nim kod. Zawiera też poprawki z wydania bezpieczeństwa Node.js z 9 grudnia 2026 r.

**Poprawki**

- Duże obrazy wstawiane w treść są zmniejszane, a sesja nie jest już resetowana, gdy dostawca odrzuci zbyt duże żądanie.
- Komunikaty o przekroczeniu czasu bramy wskazują, co nie odpowiedziało.

Pełne informacje o wydaniach upstream: [1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7), [1.0.6](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.6)`,
    fr_FR: `Mise à jour de Hermes Agent vers la version 1.0.7.

**Sécurité**

- Corrige une faille critique du Node.js intégré (CVE-2026-143945) par laquelle toute personne pouvant envoyer des données à Hermes pouvait le faire planter et, dans certaines configurations, y exécuter du code. Inclut aussi les correctifs de la version de sécurité de Node.js du 9 décembre 2026.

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
