import LegalPageLayout from "@/components/LegalPageLayout";
import { openConsentSettings } from "@/lib/consent";

const INVENTORY = [
  {
    name: "owov-consent-v1",
    owner: "Propia",
    purpose: "Guardar tu decisión sobre el uso de cookies.",
    duration: "12 meses",
    type: "Técnica exenta (almacenamiento local)",
  },
  {
    name: "Cookies de sesión de autenticación",
    owner: "Propia / plataforma de alojamiento",
    purpose: "Mantener la sesión iniciada en el área privada de administración.",
    duration: "Sesión",
    type: "Técnica exenta",
  },
  {
    name: "Analíticas de la plataforma",
    owner: "Proveedor de alojamiento (Base44)",
    purpose: "Medición agregada de visitas y rendimiento del sitio.",
    duration: "Hasta 13 meses",
    type: "Analítica — requiere consentimiento",
  },
];

export default function CookiesPolicy() {
  return (
    <LegalPageLayout
      title="Política de Cookies"
      description="Política de Cookies del Club Deportivo Elemental One Wound One Victory: inventario, finalidades y gestión del consentimiento."
      path="/politica-cookies"
    >
      <p>
        Esta Política de Cookies explica qué son las cookies, cuáles utilizamos y cómo puedes
        gestionar tu consentimiento en <strong>Club Deportivo Elemental — One Wound One Victory</strong>,
        de conformidad con el artículo 22.2 de la LSSI-CE y el RGPD.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">1. ¿Qué son las cookies?</h2>
      <p>
        Las cookies y el almacenamiento local son pequeños archivos que el sitio guarda en tu
        navegador para recordar información sobre tu visita. Permiten que la web funcione y, con tu
        permiso, medir cómo se utiliza.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">2. Categorías utilizadas</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>
          <strong>Técnicas o necesarias:</strong> imprescindibles para el funcionamiento y la
          seguridad del sitio. Están exentas de consentimiento.
        </li>
        <li>
          <strong>Analíticas:</strong> permiten medir de forma agregada las visitas y el rendimiento.
          Solo se activan si las aceptas expresamente.
        </li>
      </ul>
      <p className="mt-2">
        No utilizamos cookies publicitarias, de perfilado ni de seguimiento entre sitios.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">3. Inventario detallado</h2>
      <div className="overflow-x-auto my-4">
        <table className="w-full text-xs md:text-sm border-collapse">
          <caption className="sr-only">
            Inventario de cookies y almacenamiento local utilizados en el sitio
          </caption>
          <thead>
            <tr className="bg-primary/10">
              <th scope="col" className="text-left p-2 border border-primary/20 font-semibold">Nombre</th>
              <th scope="col" className="text-left p-2 border border-primary/20 font-semibold">Titular</th>
              <th scope="col" className="text-left p-2 border border-primary/20 font-semibold">Finalidad</th>
              <th scope="col" className="text-left p-2 border border-primary/20 font-semibold">Duración</th>
              <th scope="col" className="text-left p-2 border border-primary/20 font-semibold">Tipo</th>
            </tr>
          </thead>
          <tbody>
            {INVENTORY.map((item) => (
              <tr key={item.name}>
                <td className="p-2 border border-primary/20 align-top">{item.name}</td>
                <td className="p-2 border border-primary/20 align-top">{item.owner}</td>
                <td className="p-2 border border-primary/20 align-top">{item.purpose}</td>
                <td className="p-2 border border-primary/20 align-top">{item.duration}</td>
                <td className="p-2 border border-primary/20 align-top">{item.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">4. Tu consentimiento</h2>
      <p>
        En tu primera visita te mostramos un banner con opciones de igual prominencia para aceptar o
        rechazar. Las cookies analíticas permanecen desactivadas hasta que las aceptes y puedes
        retirar tu consentimiento en cualquier momento.
      </p>
      <button
        type="button"
        onClick={openConsentSettings}
        className="my-3 font-bebas tracking-[2px] text-sm px-5 py-3 rounded-lg border border-primary text-primary hover:bg-primary/10 transition-all"
      >
        Configurar mis preferencias de cookies
      </button>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">5. Gestión desde el navegador</h2>
      <p>
        Además, puedes configurar tu navegador para aceptar, bloquear o eliminar cookies. Instrucciones
        de los navegadores más comunes:
      </p>
      <ul className="list-disc pl-6 space-y-1">
        <li>
          <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary underline">
            Google Chrome
          </a>
        </li>
        <li>
          <a href="https://support.mozilla.org/es/kb/Borrar%20cookies" target="_blank" rel="noopener noreferrer" className="text-primary underline">
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary underline">
            Safari
          </a>
        </li>
        <li>
          <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b4-908546208c8d" target="_blank" rel="noopener noreferrer" className="text-primary underline">
            Microsoft Edge
          </a>
        </li>
      </ul>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">6. Actualización</h2>
      <p>
        Esta política puede actualizarse para reflejar cambios normativos o técnicos. La fecha de
        última actualización se muestra al inicio del documento de forma automática.
      </p>
    </LegalPageLayout>
  );
}