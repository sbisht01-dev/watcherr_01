import Hero from "@/components/sections/Hero";
import WorkGrid from "@/components/sections/WorkGrid";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import CareerTimeline from "@/components/sections/CareerTimeline";
import { JsonLd, homeSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ path: "/" });

export default function Home() {
    return (
        <main>
            <JsonLd data={homeSchema()} />
            <Hero />
            <WorkGrid />
            <Services />
            <About />
            <CareerTimeline />
        </main>
    );
}
