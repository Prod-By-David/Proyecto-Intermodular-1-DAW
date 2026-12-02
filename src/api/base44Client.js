import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { appId, token, functionsVersion, appBaseUrl, serverUrl } = appParams;

// El sitio es público (inscripciones sin login); solo /admin exige sesión.
// La autorización REAL la aplican las reglas RLS del servidor (base44/entities),
// nunca este código de navegador.
export const base44 = createClient({
  appId,
  token,
  functionsVersion,
  serverUrl,
  requiresAuth: false,
  appBaseUrl,
});
