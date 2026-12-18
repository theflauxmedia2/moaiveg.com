import { Link, useParams } from "react-router-dom";
import { BlogButtons, Linked } from "@/components/BlogBits";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Credits from "@/components/Credits";
import SEOHead from "@/components/SEOHead";
import NotFound from "@/pages/NotFound";
import { findPost, postUrl, posts } from "@/lib/blogFiles";
import { outlets } from "@/lib/outlets";
import { formatDate } from "@/lib/outletCore.js";

const SITE = "https://www.moaiveg.com";
// The nav is transparent with white text until you scroll (built for the dark photo heroes), so blog pages open
// on this dark band; on a white top the logo and links were invisible.
const band = "bg-primary pt-36 text-white";
const back = "text-sm font-medium text-[#FED6AB] underline-offset-4 hover:underline";

// /blog/ — every post, brand-wide and per outlet.
export const BlogIndex = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Journal | MOAI, Pure Veg Fine Dining in Bengaluru"
      description="Notes from MOAI's kitchens in Jayanagar and Koramangala: vegetarian food, occasions and evenings in Bengaluru."
      canonical={`${SITE}/blog/`}
      noindex={posts.length === 0}
    />
    <header><Navigation /></header>
    <main id="main-content">
      <div className={`${band} pb-16`}>
        <div className="container mx-auto max-w-5xl px-6">
          <h1 className="text-5xl font-bold md:text-6xl">Journal</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Notes from MOAI's kitchens in Jayanagar and Koramangala: vegetarian food, occasions and evenings in Bengaluru.
          </p>
        </div>
      </div>
      {posts.length === 0 ? (
        <p className="container mx-auto max-w-5xl px-6 py-16 text-lg text-muted-foreground">New stories from our kitchens are on their way.</p>
      ) : (
        <ul className="container mx-auto grid max-w-5xl gap-12 px-6 pb-24 pt-16 md:grid-cols-2">
          {posts.map((p) => (
            <li key={`${p.outlet}-${p.slug}`}>
              <Link to={postUrl(p)} className="group block">
                <img src={p.image} alt={p.imageAlt} width={600} height={400} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-2xl object-cover" />
                <p className="mt-4 text-sm text-muted-foreground">
                  <time dateTime={p.datePublished}>{formatDate(p.datePublished)}</time>
                  {p.outlet && outlets[p.outlet] ? `, ${outlets[p.outlet].name}` : ""}
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-primary group-hover:underline group-hover:underline-offset-4">{p.title}</h2>
                <p className="mt-2 text-muted-foreground">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
    <footer><Footer /><Credits /></footer>
  </div>
);

// /blog/<slug>/ and /locations/<outlet>/blog/<slug>/
export const BlogPost = () => {
  const { slug = "", outlet: outletSlug } = useParams();
  const post = findPost(slug, outletSlug);
  if (!post) return <NotFound />;
  const outlet = post.outlet ? outlets[post.outlet] : undefined;
  const url = `${SITE}${postUrl(post)}`;
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={`${post.title} | MOAI${outlet ? ` ${outlet.area}` : ""}`}
        description={post.description}
        canonical={url}
        ogImage={`${SITE}${post.image}`}
        ogType="article"
        breadcrumbs={[
          { name: "Home", item: `${SITE}/` },
          ...(outlet ? [{ name: outlet.area, item: `${SITE}/locations/${outlet.slug}/` }] : [{ name: "Journal", item: `${SITE}/blog/` }]),
          { name: post.title, item: url },
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.datePublished,
          image: `${SITE}${post.image}`,
          mainEntityOfPage: url,
          keywords: post.keywords.join(", "),
          author: { "@type": "Organization", name: post.author || "MOAI" },
          publisher: { "@type": "Organization", name: "MOAI", url: `${SITE}/` },
          ...(outlet ? { about: { "@id": `${SITE}/locations/${outlet.slug}/#restaurant` } } : {}),
        }}
      />
      <header><Navigation /></header>
      <main id="main-content">
        <article>
          <div className={`${band} pb-28 md:pb-36`}>
            <div className="container mx-auto max-w-2xl px-6">
              <Link to="/blog/" className={back}><span aria-hidden="true">← </span>Journal</Link>
              <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">{post.title}</h1>
              <p className="mt-5 text-white/80">
                <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
                {outlet && <>, <Link to={`/locations/${outlet.slug}/`} className="underline underline-offset-4 hover:text-white">{outlet.name}</Link></>}
              </p>
            </div>
          </div>
          <div className="container mx-auto max-w-5xl px-6">
            {/* Fixed 16:9 box: any photo shape fills it without squashing or a layout jump. */}
            <img src={post.image} alt={post.imageAlt} width={1600} height={900} fetchPriority="high" decoding="async" className="-mt-20 aspect-video w-full rounded-2xl object-cover shadow-xl md:-mt-28" />
          </div>
          {/* max-w-2xl at text-lg keeps lines near 70 characters. */}
          <div className="container mx-auto max-w-2xl px-6 pb-24">
            {post.sections.map((s) => (
              <section key={s.heading} className="mt-12">
                <h2 className="text-3xl font-semibold leading-snug text-primary">{s.heading}</h2>
                {s.paragraphs.map((t) => <p key={t} className="mt-4 text-lg leading-relaxed text-foreground/90"><Linked text={t} /></p>)}
                {s.list && <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-foreground/90 marker:text-primary">{s.list.map((t) => <li key={t}><Linked text={t} /></li>)}</ul>}
                <BlogButtons buttons={s.buttons} />
              </section>
            ))}
            {/* The last section may already end with a booking button (D-55): don't show two in a row. */}
            {outlet && !post.sections.slice(-1).some((s) => s.buttons?.some((b) => b.url.includes("reservego.co"))) && (
              <p className="mt-14">
                <a href={outlet.booking} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-[#80664d] px-7 py-3.5 font-medium text-white hover:bg-[#735c45] transition-transform duration-150 ease-out active:scale-[0.97]">
                  Reserve a table at {outlet.name}
                </a>
              </p>
            )}
            <p className="mt-12 border-t border-border pt-6">
              <Link to="/blog/" className="font-medium text-primary underline-offset-4 hover:underline"><span aria-hidden="true">← </span>All journal posts</Link>
            </p>
          </div>
        </article>
      </main>
      <footer><Footer /><Credits /></footer>
    </div>
  );
};
