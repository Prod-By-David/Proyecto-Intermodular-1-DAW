import LegalPageLayout from "@/components/LegalPageLayout";

function Pendiente({ children = "pendiente de completar" }) {
  return <span className="text-destructive font-semibold">{children}</span>;
}

export default function LegalNotice() {
  return (
    <LegalPageLayout
      title="Aviso Legal"
      description="Aviso Legal del Club Deportivo Elemental One Wound One Victory conforme a la LSSI-CE."
      path="/aviso-legal"
    >
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002 de Servicios de la Sociedad de la Información
        y de Comercio Electrónico (LSSI-CE), se informa a los usuarios sobre los datos identificativos
        del titular del sitio web.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">1. Titular</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Denominación:</strong> Club Deportivo Elemental — One Wound One Victory</li>
        <li><strong>NIF/CIF:</strong> <Pendiente /></li>
        <li><strong>Domicilio:</strong> San Martín de Valdeiglesias, 28680, Madrid — <Pendiente>dirección completa (calle y número)</Pendiente></li>
        <li><strong>Correo electrónico:</strong> <Pendiente /></li>
        <li><strong>Teléfono:</strong> 622 36 06 11 / 637 44 95 05</li>
        <li><strong>Datos de inscripción registral:</strong> <Pendiente>Registro de Entidades Deportivas de la Comunidad de Madrid</Pendiente></li>
        <li><strong>Actividad:</strong> club deportivo elemental sin ánimo de lucro — entrenamiento funcional y asesoramiento en suplementación deportiva</li>
      </ul>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">2. Objeto</h2>
      <p>
        El objeto de este sitio web es informar sobre los servicios del club deportivo, gestionar
        inscripciones y facilitar el contacto con los interesados. El uso del sitio web implica la
        aceptación de las presentes condiciones y de los{" "}
        <a href="/terminos" className="text-primary underline">Términos y Condiciones de Uso</a>.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">3. Condiciones de uso</h2>
      <p>
        El usuario se compromete a utilizar el sitio conforme a la ley, a la buena fe y a los presentes
        términos, absteniéndose de cualquier uso que pueda dañar el funcionamiento del sitio o los
        derechos de terceros.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">4. Propiedad intelectual</h2>
      <p>
        Todo el contenido del sitio web (textos, imágenes, logotipos, diseño y código) es propiedad de
        Club Deportivo Elemental — One Wound One Victory y está protegido por la legislación vigente
        sobre propiedad intelectual e industrial. Queda prohibida su reproducción, distribución o
        modificación sin autorización expresa.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">5. Responsabilidad</h2>
      <p>
        El titular no se hace responsable de los posibles daños derivados del uso del sitio web, ni de
        los contenidos de los enlaces a sitios externos que pudieran aparecer. Se reserva el derecho a
        modificar el contenido del sitio sin previo aviso.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">6. Protección de datos</h2>
      <p>
        El tratamiento de datos personales se realiza conforme a nuestra{" "}
        <a href="/politica-privacidad" className="text-primary underline">Política de Privacidad</a> y
        a nuestra{" "}
        <a href="/politica-cookies" className="text-primary underline">Política de Cookies</a>.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">7. Legislación aplicable</h2>
      <p>
        El presente aviso legal se rige por la legislación española. Cualquier controversia se
        someterá a los juzgados y tribunales de Madrid, salvo que la normativa de protección de datos
        o de consumo establezca otra cosa.
      </p>
    </LegalPageLayout>
  );
}