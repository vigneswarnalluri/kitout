import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import QuoteForm from "@/components/sections/QuoteForm";
import JsonLd from "@/components/seo/JsonLd";
import { hardscapes, hardscapeUses } from "@/lib/hardscapes";
import { abs, breadcrumbSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Rosetta Hardscapes: Retaining Walls & Fire Pits, Bessemer AL",
  description:
    "Rosetta Hardscapes blocks from Kit Out, made in the Birmingham area by RCM Alabama: Kodah, Heartwood and Grand Ledge walls, fire pit kits and outdoor living, for foundation prep and backyards.",
  path: "/hardscapes",
  image: { url: "/images/hardscapes/kodah-terrace.jpg", width: 1200, height: 801, alt: "Terraced patio with Kodah retaining walls by Rosetta Hardscapes" },
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${abs("/hardscapes")}#service`,
  name: "Rosetta Hardscapes walls, fire pits and outdoor living",
  serviceType: "Hardscaping",
  description:
    "Rosetta Hardscapes wet-cast concrete blocks, made in the Birmingham area by RCM Alabama and offered through Kit Out Container Co. for foundation prep, backyard hardscapes and outdoor living.",
  url: abs("/hardscapes"),
  image: abs("/images/hardscapes/kodah-terrace.jpg"),
  provider: { "@id": `${abs("/")}#business` },
  areaServed: { "@type": "State", name: "Alabama" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Rosetta Hardscapes",
    itemListElement: hardscapes.map((h) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: h.name, description: h.text, brand: { "@type": "Brand", name: "Rosetta Hardscapes" } } })),
  },
};

export default function HardscapesPage() {
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Hardscapes", path: "/hardscapes" }])]} />
      <PageHero
        eyebrow="Rosetta Hardscapes"
        title="Walls that look like real stone."
        text="Premium wet-cast concrete blocks by Rosetta Hardscapes, made in the Birmingham area by RCM Alabama and offered through Kit Out for foundation prep, backyard hardscapes and outdoor living."
      >
        <a href="#patterns" className="btn btn-outline-white">
          See the Patterns
        </a>
        <a href="#quote" className="btn btn-gold">
          Request a Quote
        </a>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="prose" data-reveal="left">
            <span className="eyebrow">Alongside your container</span>
            <div className="divider" />
            <p>
              A container needs firm, level ground, and a good backyard needs walls, steps and somewhere to sit. We offer Rosetta Hardscapes blocks so the groundwork and the outdoor space can be
              planned with your build.
            </p>
            <p>
              Rosetta blocks are wet-cast, so each face carries the detail of real stone or wood, with the strength of concrete. They are made locally by RCM Alabama, the same yard that supplies
              base stone and site materials.
            </p>
            <p>
              The complete backyard package: a Kit Out hangout container, Rosetta walls and a fire pit. One crew, one call, done. Call Rick at <a href={site.phoneHref}>{site.phone}</a>.
            </p>
          </div>
          <div className="split-art" data-reveal="right">
            <div className="photo">
              <Image src="/images/hardscapes/kodah-terrace.jpg" alt="Terraced patio with Kodah retaining walls, outdoor seating and planting" fill sizes="(max-width: 860px) 100vw, 50vw" />
              <span className="plate">Kodah retaining walls</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream" id="patterns">
        <div className="container">
          <span className="eyebrow">Patterns and uses</span>
          <div className="divider" />
          <h2 className="section-heading">Four ways to build outdoors.</h2>
          <div className="card-grid card-grid-2" data-reveal="stagger">
            {hardscapes.map((h) => (
              <article className="model-card" key={h.name}>
                <div className="model-card-art">
                  <Image src={`/images/hardscapes/${h.photo}.jpg`} alt={h.alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
                </div>
                <div className="model-card-body">
                  <p className="model-tag">{h.tag}</p>
                  <h3>{h.name}</h3>
                  <p className="model-desc">{h.text}</p>
                  <ul className="pills pills-left">
                    {h.uses.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="note">Product photos courtesy of RCM Alabama and Rosetta Hardscapes. Ask us about colors and samples.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Where we use them</span>
          <div className="divider" />
          <div className="strip" data-reveal="stagger">
            {hardscapeUses.map((u, i) => (
              <div className="strip-card" key={u.title}>
                <p className="strip-num">0{i + 1}</p>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream" id="quote">
        <div className="container">
          <div className="form-panel">
            <h2>Request a hardscape quote</h2>
            <p>Tell us where the project is and what you have in mind: a wall, a fire pit, or a full backyard. We will come back with a price.</p>
            <QuoteForm defaultModel="Rosetta hardscapes" />
          </div>
        </div>
      </section>
    </>
  );
}
