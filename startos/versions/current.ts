import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.16:0',
  releaseNotes: {
    en_US:
      'Updates Hermes Agent to 1.0.5. Grant read-only or read/write access to individual workspace folders in Shared Volumes. Find them under /mnt/shared. Requires StartOS 0.4.3.',
    es_ES:
      'Actualiza Hermes Agent a 1.0.5. En Volúmenes compartidos, da acceso de solo lectura o de lectura y escritura a cada carpeta. Las encontrarás en /mnt/shared. Requiere StartOS 0.4.3.',
    de_DE:
      'Aktualisiert Hermes Agent auf 1.0.5. Unter Freigegebene Volumes können Sie für einzelne Ordner Lese- oder Schreibzugriff erteilen. Die Ordner liegen unter /mnt/shared. Erfordert StartOS 0.4.3.',
    pl_PL:
      'Aktualizuje Hermes Agent do wersji 1.0.5. W sekcji Woluminy udostępnione przyznaj dostęp do odczytu lub do odczytu i zapisu dla poszczególnych folderów. Znajdziesz je w /mnt/shared. Wymaga StartOS 0.4.3.',
    fr_FR:
      'Mise à jour de Hermes Agent vers la version 1.0.5. Dans Volumes partagés, autorisez la lecture seule ou la lecture et l’écriture pour chaque dossier. Les dossiers se trouvent dans /mnt/shared. Nécessite StartOS 0.4.3.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
