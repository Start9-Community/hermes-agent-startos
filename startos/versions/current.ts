import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.16:0',
  releaseNotes: {
    en_US: `Updated Hermes Agent to 1.0.5, which includes the Hermes 0.23 and 1.0 releases, and added access to shared folders.

**Features**

- Grant Hermes Read or Read/write access to individual folders in Shared Volumes. Granted folders appear under /mnt/shared.
- Manage MCP servers and their tools from one place with \`/mcp\`.

**Changes**

- \`/reload-mcp\` and \`/reload-skills\` are now \`/reload mcp\` and \`/reload skills\`.

**Security**

- Fixes a high-severity dashboard flaw (GHSA-jhq9-2fj9-wjvq) through which a web page opened while you were signed in to the dashboard could overwrite files.

**Action required**

- Generic webhook senders must sign requests with \`X-Webhook-Signature-V2\` and \`X-Webhook-Timestamp\`. The old \`X-Webhook-Signature\` header is rejected.
- The \`browser_*\` tools are replaced by \`browser_exec\`. Update any skill or prompt of your own that names them.

Full upstream release notes: [1.0.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0), [0.23.0](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.0)`,
    es_ES: `Actualiza Hermes Agent a 1.0.5, que incluye las versiones 0.23 y 1.0 de Hermes, y añade acceso a carpetas compartidas.

**Funciones**

- Conceda a Hermes acceso de Lectura o Lectura/escritura a carpetas concretas en Volúmenes compartidos. Las carpetas concedidas aparecen en /mnt/shared.
- Gestione los servidores MCP y sus herramientas desde un solo lugar con \`/mcp\`.

**Cambios**

- \`/reload-mcp\` y \`/reload-skills\` pasan a ser \`/reload mcp\` y \`/reload skills\`.

**Seguridad**

- Corrige una vulnerabilidad grave del panel (GHSA-jhq9-2fj9-wjvq) por la que una página web abierta con la sesión del panel iniciada podía sobrescribir archivos.

**Acción necesaria**

- Los remitentes de webhooks genéricos deben firmar las solicitudes con \`X-Webhook-Signature-V2\` y \`X-Webhook-Timestamp\`. La antigua cabecera \`X-Webhook-Signature\` se rechaza.
- Las herramientas \`browser_*\` se sustituyen por \`browser_exec\`. Actualice las habilidades o instrucciones propias que las mencionen.

Notas completas de upstream: [1.0.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0), [0.23.0](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.0)`,
    de_DE: `Aktualisiert Hermes Agent auf 1.0.5, das die Hermes-Versionen 0.23 und 1.0 enthält, und ermöglicht den Zugriff auf freigegebene Ordner.

**Funktionen**

- Erteilen Sie Hermes unter Freigegebene Volumes für einzelne Ordner den Zugriff Lesen oder Lesen/Schreiben. Freigegebene Ordner erscheinen unter /mnt/shared.
- Verwalten Sie MCP-Server und ihre Werkzeuge an einer Stelle mit \`/mcp\`.

**Änderungen**

- \`/reload-mcp\` und \`/reload-skills\` heißen jetzt \`/reload mcp\` und \`/reload skills\`.

**Sicherheit**

- Behebt eine schwerwiegende Schwachstelle im Dashboard (GHSA-jhq9-2fj9-wjvq), über die eine Webseite, die bei angemeldetem Dashboard geöffnet wurde, Dateien überschreiben konnte.

**Erforderliche Schritte**

- Generische Webhook-Absender müssen Anfragen mit \`X-Webhook-Signature-V2\` und \`X-Webhook-Timestamp\` signieren. Der alte Header \`X-Webhook-Signature\` wird abgelehnt.
- Die Werkzeuge \`browser_*\` werden durch \`browser_exec\` ersetzt. Passen Sie eigene Skills oder Prompts an, die sie nennen.

Vollständige Upstream-Versionshinweise: [1.0.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0), [0.23.0](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.0)`,
    pl_PL: `Aktualizuje Hermes Agent do wersji 1.0.5, która obejmuje wydania Hermes 0.23 i 1.0, oraz dodaje dostęp do folderów współdzielonych.

**Funkcje**

- W sekcji Woluminy współdzielone przyznaj Hermesowi dostęp „Odczyt” lub „Odczyt/zapis” do wybranych folderów. Udostępnione foldery pojawiają się w /mnt/shared.
- Zarządzaj serwerami MCP i ich narzędziami w jednym miejscu za pomocą \`/mcp\`.

**Zmiany**

- \`/reload-mcp\` i \`/reload-skills\` to teraz \`/reload mcp\` i \`/reload skills\`.

**Bezpieczeństwo**

- Naprawia poważną lukę w panelu (GHSA-jhq9-2fj9-wjvq), przez którą strona internetowa otwarta przy zalogowanym panelu mogła nadpisywać pliki.

**Wymagane działania**

- Nadawcy ogólnych webhooków muszą podpisywać żądania nagłówkami \`X-Webhook-Signature-V2\` i \`X-Webhook-Timestamp\`. Stary nagłówek \`X-Webhook-Signature\` jest odrzucany.
- Narzędzia \`browser_*\` zastąpiono narzędziem \`browser_exec\`. Zaktualizuj własne umiejętności lub prompty, które je wymieniają.

Pełne informacje o wydaniach upstream: [1.0.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0), [0.23.0](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.0)`,
    fr_FR: `Mise à jour de Hermes Agent vers la version 1.0.5, qui inclut les versions 0.23 et 1.0 de Hermes, et ajout de l’accès aux dossiers partagés.

**Fonctionnalités**

- Accordez à Hermes un accès Lecture ou Lecture/écriture à des dossiers précis dans Volumes partagés. Les dossiers accordés apparaissent dans /mnt/shared.
- Gérez les serveurs MCP et leurs outils depuis un seul endroit avec \`/mcp\`.

**Changements**

- \`/reload-mcp\` et \`/reload-skills\` deviennent \`/reload mcp\` et \`/reload skills\`.

**Sécurité**

- Corrige une faille grave du tableau de bord (GHSA-jhq9-2fj9-wjvq) par laquelle une page web ouverte pendant une session connectée au tableau de bord pouvait écraser des fichiers.

**Action requise**

- Les expéditeurs de webhooks génériques doivent signer leurs requêtes avec \`X-Webhook-Signature-V2\` et \`X-Webhook-Timestamp\`. L’ancien en-tête \`X-Webhook-Signature\` est refusé.
- Les outils \`browser_*\` sont remplacés par \`browser_exec\`. Mettez à jour vos propres compétences ou prompts qui les mentionnent.

Notes de version complètes en amont : [1.0.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0), [0.23.0](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
