"use client";
// One job: terms of service screen (EN/ES) for Farolita.
import { useLanguage } from "@/components/Language";

const EN = {
  title: "Terms of Service",
  updated: "Last updated: December 27, 2026",
  intro:
    "Welcome to Farolita. By creating a zapato or leaving a cartita, you agree to these simple terms.",
  sections: [
    ["What Farolita is", "Farolita is a free way to save little messages for a special day. A zapato owner shares their link, friends leave cartitas, and the owner opens them on the unlock day with their private code."],
    ["Be kind", "Leave messages you would be happy to receive. Do not post anything hateful, harassing, threatening, illegal, or that shares someone else's private information. We may remove pages or cartitas that break this rule."],
    ["Your messages are yours", "You keep ownership of the words you write. By leaving a cartita, you give Farolita permission to store it and show it to the zapato owner when it unlocks — that is the whole point of the service."],
    ["Your owner code", "Your owner code is shown once and is the only key to your cartitas. Keep it somewhere safe. We store only a scrambled version and cannot recover a lost code or open your cartitas for you."],
    ["Links are shareable", "Anyone with a zapato link can view that page and leave a cartita. Only share your link with people you want to invite."],
    ["No guarantees", "Farolita is provided as-is, free of charge. We work to keep it running, but we cannot promise it will always be available or error-free. Save anything precious somewhere else too."],
    ["Changes and contact", "We may update these terms; the date above will change when we do. Continuing to use Farolita means you accept the updated terms. Questions: message @farolita.app on Instagram."],
  ] as [string, string][],
};

const ES = {
  title: "Términos de servicio",
  updated: "Última actualización: 27 de diciembre de 2026",
  intro:
    "Bienvenido a Farolita. Al crear un zapato o dejar una cartita, aceptas estos términos sencillos.",
  sections: [
    ["Qué es Farolita", "Farolita es una forma gratuita de guardar mensajitos para un día especial. El dueño del zapato comparte su enlace, sus amigos dejan cartitas, y el dueño las abre el día de apertura con su código privado."],
    ["Sé amable", "Deja mensajes que te gustaría recibir. No publiques nada odioso, acosador, amenazante, ilegal, ni información privada de otra persona. Podemos eliminar páginas o cartitas que rompan esta regla."],
    ["Tus mensajes son tuyos", "Tú sigues siendo dueño de las palabras que escribes. Al dejar una cartita, das permiso a Farolita de guardarla y mostrarla al dueño del zapato cuando se abra — ese es el propósito del servicio."],
    ["Tu código de dueño", "Tu código se muestra una sola vez y es la única llave de tus cartitas. Guárdalo en un lugar seguro. Solo guardamos una versión cifrada y no podemos recuperar un código perdido ni abrir tus cartitas por ti."],
    ["Los enlaces se comparten", "Cualquiera con el enlace de un zapato puede ver esa página y dejar una cartita. Comparte tu enlace solo con las personas que quieres invitar."],
    ["Sin garantías", "Farolita se ofrece tal cual, gratis. Trabajamos para mantenerlo funcionando, pero no podemos prometer que siempre estará disponible o sin errores. Guarda lo más preciado también en otro lugar."],
    ["Cambios y contacto", "Podemos actualizar estos términos; la fecha de arriba cambiará cuando lo hagamos. Seguir usando Farolita significa que aceptas los términos actualizados. Preguntas: mensaje a @farolita.app en Instagram."],
  ] as [string, string][],
};

export default function TermsPage() {
  const { lang } = useLanguage();
  const t = lang === "es" ? ES : EN;
  return (
    <section className="pt-4">
      <h1 className="font-display text-3xl text-noche-900">{t.title}</h1>
      <p className="mt-1 text-sm text-noche-900/60">{t.updated}</p>
      <p className="mt-4 text-noche-900/80">{t.intro}</p>
      {t.sections.map(([heading, body]) => (
        <div key={heading} className="mt-5">
          <h2 className="font-display text-xl text-noche-900">{heading}</h2>
          <p className="mt-1 text-noche-900/80">{body}</p>
        </div>
      ))}
    </section>
  );
}
