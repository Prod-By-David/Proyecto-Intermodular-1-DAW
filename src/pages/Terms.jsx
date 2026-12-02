import LegalPageLayout from "@/components/LegalPageLayout";

export default function Terms() {
  return (
    <LegalPageLayout
      title="Términos y Condiciones de Uso"
      description="Términos y Condiciones de Uso del sitio web del Club Deportivo Elemental One Wound One Victory."
      path="/terminos"
    >
      <p>
        Los presentes Términos y Condiciones regulan el acceso y uso del sitio web de{" "}
        <strong>Club Deportivo Elemental — One Wound One Victory</strong>. La navegación por el sitio
        atribuye la condición de usuario e implica la aceptación plena de estas condiciones.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">1. Objeto</h2>
      <p>
        Este sitio web tiene carácter informativo y permite solicitar la inscripción en las
        actividades deportivas del club, así como contactar con la entidad. La información publicada
        no constituye una oferta contractual vinculante hasta que el club confirme la plaza.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">2. Uso permitido</h2>
      <p>El usuario se compromete a:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Facilitar datos veraces, exactos y actualizados en los formularios.</li>
        <li>No suplantar la identidad de terceras personas ni actuar en su nombre sin autorización.</li>
        <li>No introducir contenidos ilícitos, difamatorios, discriminatorios o que vulneren derechos de terceros.</li>
        <li>No realizar acciones que puedan dañar, sobrecargar o impedir el normal funcionamiento del sitio.</li>
        <li>No intentar acceder a áreas restringidas ni a datos de otros usuarios por medios no autorizados.</li>
      </ul>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">3. Propiedad intelectual e industrial</h2>
      <p>
        Todos los contenidos del sitio (textos, imágenes, logotipos, marcas, diseño, estructura y
        código fuente) son titularidad del club o se utilizan con autorización y están protegidos por
        la normativa de propiedad intelectual e industrial. Queda prohibida su reproducción,
        distribución, comunicación pública o transformación sin autorización expresa y por escrito.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">4. Enlaces a terceros</h2>
      <p>
        El sitio puede incluir enlaces a servicios de terceros, como mapas o redes sociales. El club no
        controla ni asume responsabilidad sobre sus contenidos, políticas o prácticas de privacidad.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">5. Responsabilidad</h2>
      <p>
        El club adopta medidas razonables para mantener el sitio disponible y libre de errores, pero no
        garantiza la ausencia de interrupciones, fallos técnicos o inexactitudes. La práctica de
        actividad física debe realizarse bajo supervisión profesional y según el estado de salud de
        cada persona; el sitio no sustituye el consejo médico.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">6. Protección de datos</h2>
      <p>
        El tratamiento de datos personales se rige por nuestra{" "}
        <a href="/politica-privacidad" className="text-primary underline">
          Política de Privacidad
        </a>{" "}
        y por la{" "}
        <a href="/politica-cookies" className="text-primary underline">
          Política de Cookies
        </a>
        .
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">7. Modificaciones</h2>
      <p>
        El club se reserva el derecho a modificar estos términos para adaptarlos a cambios normativos
        o de servicio. La versión vigente será siempre la publicada en este sitio, con la fecha de
        actualización indicada al inicio del documento.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">8. Nulidad parcial</h2>
      <p>
        Si alguna cláusula fuese declarada nula o inaplicable, el resto del articulado continuará
        siendo válido y se interpretará conforme a la finalidad perseguida por las partes.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">9. Ley aplicable y jurisdicción</h2>
      <p>
        Estas condiciones se rigen por la legislación española. Para la resolución de controversias
        serán competentes los juzgados y tribunales de Madrid, salvo que la normativa de consumo
        establezca otro fuero a favor del usuario.
      </p>
    </LegalPageLayout>
  );
}