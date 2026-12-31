import Header from "@/components/header";
import Footer from "@/components/footer";
import { getContent } from "@/lib/content";
import ActiveSectionContextProvider from "@/context/active-section-context";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { profile, sections } = await getContent();

  return (
    <div className="relative pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <ActiveSectionContextProvider>
        <Header name={profile.name} />
        {children}
        <Footer name={profile.name} text={sections.footer.text} />
      </ActiveSectionContextProvider>
    </div>
  );
}
