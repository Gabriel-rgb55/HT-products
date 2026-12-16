import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Integritetspolicy | HT Products",
};

// UTKAST: kontrollera texten och fyll i alla [FYLL I] innan publicering.
const sections = [
  {
    title: "Vem ansvarar för uppgifterna?",
    text: "HT Products AB (organisationsnummer [FYLL I]), Tagenevägen 21B, 425 37 Hisings Kärra, är personuppgiftsansvarig. Kontakta oss på ted@htproducts.se.",
  },
  {
    title: "Vilka uppgifter samlar vi in?",
    text: "När du skickar en offertförfrågan: namn, företag, e-postadress, telefonnummer (frivilligt), ditt meddelande och de produkter du valt. Din IP-adress används tillfälligt för att skydda formuläret mot missbruk.",
  },
  {
    title: "Varför och med vilken rättslig grund?",
    text: "Vi använder uppgifterna för att besvara din förfrågan och lämna en offert, samt för att skydda webbplatsen mot missbruk. Den rättsliga grunden är vårt berättigade intresse av att hantera förfrågningar från företagskunder och skydda våra system.",
  },
  {
    title: "Vem får ta del av uppgifterna?",
    text: "Förfrågan skickas med e-posttjänsten Resend och tas emot i vår e-post. Våra leverantörer av e-post och drift, [FYLL I], behandlar uppgifterna för vår räkning. Uppgifter kan då överföras till länder utanför EU/EES, med stöd av [FYLL I: skyddsåtgärd].",
  },
  {
    title: "Hur länge sparas uppgifterna?",
    text: "Vi sparar din förfrågan i [FYLL I: tidsperiod] och raderar den sedan, om vi inte behöver spara den längre på grund av en affär eller ett lagkrav.",
  },
  {
    title: "Lagring i din webbläsare",
    text: "Din offertlista sparas i webbläsarens lokala lagring så att den finns kvar mellan besök. Den skickas till oss först när du skickar förfrågan. Du kan tömma listan när du vill.",
  },
  {
    title: "Dina rättigheter",
    text: "Du kan begära tillgång till, rättelse eller radering av dina uppgifter, begära begränsning och invända mot behandlingen. Du kan också lämna klagomål till Integritetsskyddsmyndigheten (IMY).",
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#050816]">
      <section className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-4xl font-bold text-white">Integritetspolicy</h1>

        {sections.map((section) => (
          <div key={section.title} className="mt-10">
            <h2 className="text-2xl font-semibold text-white">
              {section.title}
            </h2>
            <p className="mt-3 leading-7 text-slate-400">{section.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
