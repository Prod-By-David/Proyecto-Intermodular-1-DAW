import LegalPageLayout from "@/components/LegalPageLayout";

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Política de Privacidad"
      description="Política de Privacidad del Club Deportivo Elemental One Wound One Victory conforme al RGPD y LOPDGDD."
      path="/politica-privacidad"
    >
      <p>
        <strong>Club Deportivo Elemental — One Wound One Victory</strong>, con domicilio en
        San Martín de Valdeiglesias (Madrid), como responsable del tratamiento de los datos
        personales, informa a los usuarios sobre su Política de Privacidad de conformidad con el
        Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos (LOPDGDD).
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">1. Datos recogidos</h2>
      <p>
        Recogemos los siguientes datos personales a través del formulario de inscripción: nombre,
        apellidos, teléfono y mensaje opcional. Estos datos son necesarios para gestionar la
        inscripción y el contacto con el usuario.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">2. Finalidad del tratamiento</h2>
      <p>Los datos se utilizan exclusivamente para:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Gestionar y procesar las inscripciones en las actividades del club.</li>
        <li>Atender consultas y solicitudes de información.</li>
        <li>Mantener la lista de espera cuando el cupo de plazas esté completo.</li>
        <li>Comunicarnos con el usuario para confirmar su plaza o gestionar su inscripción.</li>
      </ul>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">3. Base jurídica</h2>
      <p>
        La base jurídica para el tratamiento de los datos es el consentimiento explícito del
        usuario al enviar el formulario de inscripción.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">4. Conservación de los datos</h2>
      <p>
        Los datos se conservarán durante el tiempo necesario para cumplir con la finalidad para la
        que fueron recogidos, y en cualquier caso hasta que el usuario solicite su supresión.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">5. Destinatarios</h2>
      <p>
        No se ceden los datos a terceros, salvo obligación legal. No se realizan transferencias
        internacionales de datos.
      </p>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">6. Derechos del usuario</h2>
      <p>
        El usuario puede ejercer en cualquier momento sus derechos de acceso, rectificación,
        supresión, limitación del tratamiento, portabilidad de los datos y oposición, dirigiéndose a:
      </p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Club Deportivo Elemental — One Wound One Victory</li>
        <li>San Martín de Valdeiglesias, Madrid (28680)</li>
        <li>Teléfono: 622 36 06 11 / 637 44 95 05</li>
      </ul>

      <h2 className="font-bebas text-xl tracking-[3px] text-primary mt-8 mb-2">7. Reclamaciones</h2>
      <p>
        Si el usuario considera que sus derechos han sido vulnerados, puede presentar una
        reclamación ante la Agencia Española de Protección de Datos (AEPD) a través de su sitio web{" "}
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-primary underline">
          www.aepd.es
        </a>
        .
      </p>
    </LegalPageLayout>
  );
}