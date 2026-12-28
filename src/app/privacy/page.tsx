"use client";
// One job: privacy policy screen (EN/ES), matching what Farolita collects.
import { useLanguage } from "@/components/Language";

const EN = {
  title: "Privacy Policy",
  updated: "Last updated: December 27, 2026",
  intro:
    "Farolita lets you make a zapato page and lets friends leave you little messages (cartitas) that open on a special day. This page explains, in plain words, what we collect and why.",
  sections: [
    ["What we collect", "Only what you type in: the zapato owner's name, their optional wish for Los Reyes, shoe color and emblem choices, and each cartita's giver name and message. We also store the time each page and cartita was created. There are no accounts, no passwords, and we do not ask for your email or phone number."],
    ["Your owner code", "When you create a zapato you get a private owner code. We store only a scrambled (hashed) version of it, never the code itself. Keep your code safe — without it, your cartitas cannot be opened and we cannot recover it."],
    ["Who can see what", "Anyone with your zapato link can see the owner's name, wish, and how many cartitas are waiting. Cartita messages stay locked until the unlock day, and then only the owner with the code can read them. Do not put private information (addresses, passwords, financial details) in a cartita."],
    ["Cookies and tracking", "Farolita uses no advertising or tracking cookies and no analytics. Your phone or browser remembers only your language choice (English/Spanish) on your own device."],
    ["Where data lives", "Pages and cartitas are stored in our database (Neon) and the site is hosted on Vercel. Those providers may process basic technical data, such as IP addresses in server logs, to run and protect the service. We do not sell your information or share it for advertising."],
    ["How long we keep it", "We keep your zapato and cartitas so you can open them on the special day and revisit them after. If you want your page and its cartitas deleted, message us and we will remove them."],
    ["Children", "Farolita is made for families, but creating a zapato or leaving a cartita should be done by an adult, or by a child with a parent or guardian's permission. If you believe a child shared personal information without permission, contact us and we will delete it."],
    ["Changes and contact", "If this policy changes, we will update this page and the date above. Questions or deletion requests: message @farolita.app on Instagram."],
  ] as [string, string][],
};

const ES = {
  title: "Política de privacidad",
  updated: "Última actualización: 27 de diciembre de 2026",
  intro:
    "Farolita te permite crear tu página de zapato y que tus amigos te dejen mensajitos (cartitas) que se abren en tu día especial. Esta página explica, en palabras sencillas, qué guardamos y para qué.",
  sections: [
    ["Qué guardamos", "Solo lo que tú escribes: el nombre del dueño del zapato, su deseo opcional para los Reyes, el color y emblema del zapato, y el nombre y mensaje de cada cartita. También guardamos la hora en que se creó cada página y cartita. No hay cuentas ni contraseñas, y no pedimos tu correo ni tu teléfono."],
    ["Tu código de dueño", "Al crear tu zapato recibes un código privado. Guardamos solo una versión cifrada (hash), nunca el código en sí. Cuida tu código: sin él no se pueden abrir tus cartitas y no podemos recuperarlo."],
    ["Quién puede ver qué", "Cualquiera con el enlace de tu zapato puede ver el nombre del dueño, su deseo y cuántas cartitas esperan. Los mensajes quedan cerrados hasta el día de apertura, y entonces solo el dueño con su código puede leerlos. No pongas información privada (direcciones, contraseñas, datos financieros) en una cartita."],
    ["Cookies y rastreo", "Farolita no usa cookies de publicidad ni de rastreo, ni analíticas. Tu teléfono o navegador recuerda solo tu idioma (inglés/español) en tu propio aparato."],
    ["Dónde viven los datos", "Las páginas y cartitas se guardan en nuestra base de datos (Neon) y el sitio se hospeda en Vercel. Esos proveedores pueden procesar datos técnicos básicos, como direcciones IP en registros del servidor, para operar y proteger el servicio. No vendemos tu información ni la compartimos para publicidad."],
    ["Cuánto tiempo lo guardamos", "Guardamos tu zapato y tus cartitas para que puedas abrirlas en tu día especial y volver a verlas después. Si quieres que borremos tu página y sus cartitas, escríbenos y las eliminamos."],
    ["Niños", "Farolita es para la familia, pero crear un zapato o dejar una cartita debe hacerlo un adulto, o un niño con permiso de su padre, madre o tutor. Si crees que un niño compartió información personal sin permiso, contáctanos y la borramos."],
    ["Cambios y contacto", "Si esta política cambia, actualizaremos esta página y la fecha de arriba. Preguntas o solicitudes de borrado: mensaje a @farolita.app en Instagram."],
  ] as [string, string][],
};

export default function PrivacyPage() {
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
