import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.0:15',
  releaseNotes: {
    en_US: 'The web interface now accepts both IPv4 and IPv6 connections.',
    es_ES: 'La interfaz web ahora acepta conexiones por IPv4 e IPv6.',
    de_DE: 'Die Weboberfläche akzeptiert jetzt IPv4- und IPv6-Verbindungen.',
    pl_PL: 'Interfejs WWW obsługuje teraz połączenia przez IPv4 i IPv6.',
    fr_FR: 'L’interface web accepte désormais les connexions IPv4 et IPv6.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
