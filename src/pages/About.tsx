import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import journalImage from "@/assets/cards/mend_journal.png";
import apprenticeImage from "@/assets/cards/apprentice.png";
import podcastImage from "@/assets/cards/podcast.png";
import renderImage from "@/assets/cards/render_cover.png";
import prisonAndTimeImage from "@/assets/cards/prison_and_time.png";
import newsImage from "@/assets/cards/news_events.jpg";

const About = () => {
  return (
    <>
      <Hero />
      
      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 pr-[1in] pl-4 md:pl-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Row 1: 3 cards */}
            <FeatureCard
              title={
                <span>
                  <em>Mend</em>, The Journal
                </span>
              }
              description="Mend is an annual open-access publication celebrating the lives and creative work of systems-impacted people."
              image={journalImage}
              imageAlt="Mend 2025 cover image"
              link="https://surface.syr.edu/mend/"
              external
            />
            
            <FeatureCard
              title="Digital Media Publishing Apprenticeship"
              description="Impacted people in Syracuse build multimodal storytelling skills through our apprenticeship. Learn more about becoming an editor."
              image={apprenticeImage}
              imageAlt="Apprenticeship program participants"
              link="/join"
              external={false}
            />
            
            <FeatureCard
              title={
                <span>
                  <em>Mend</em> Fences: New Podcast Series
                </span>
              }
              description={
                <span>
                  In <em>Mend Fences</em>, our new podcast series, editors reflect on themes 
                  that appear in the journal and in our archive. Available on all major podcast platforms. 
                </span>
              }
              image={podcastImage}
              imageAlt="Podcast recording setup"
              link="https://podcasts.apple.com/us/podcast/mend-fences/id1884876834"
              external
            />
            
            <FeatureCard
              title={<span>Special Issue: <em>render</em></span>}
              description={
                <span>
                  <em>render</em>, created by Katherine Nikolau, celebrates the creative work and activism of nine justice-impacted artists.
                </span>
              }
              image={renderImage}
              imageAlt="Cover of render special issue"
              link="https://surface.syr.edu/mendbooks/1/"
              external
            />

            {/* Row 2: 2 cards */}
            <FeatureCard
              title="New Film: Prison and Time"
              description="In 'Prison and Time,' Mend writer Marvin Wade and Evan Bode collaborate on a powerful film."
              image={prisonAndTimeImage}
              imageAlt="Prison and Time film still"
              link="https://www.nytimes.com/2026/05/27/opinion/america-incarceration-prison-time-film.html"
              external
            />
            
            <FeatureCard
              title="News and Events"
              description="Learn about our upcoming workshops, public programs, and celebrations that highlight our community."
              image={newsImage}
              imageAlt="Community gathering at event"
              link="/news"
              external={false}
            />
          </div>
        </div>
      </section>

      {/* About Project Mend Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6 pr-[1in] pl-4 md:pl-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            About Project Mend
          </h2>
          
          <div className="space-y-6 text-foreground/90 leading-relaxed">
            <p>
Project Mend is a grassroots, multimodal, open-access archive that amplifies the scholarly and creative contributions of people who are currently or formerly incarcerated, along with their broader communities. Many of our contributors are Black and brown individuals working to interrupt cycles of incarceration. Through this work, the archive pushes back against dominant narratives that diminish, silence, or dehumanize these lives.            </p>
            
            <p>
              The initiative explores how people learn to write themselves into new identities and new lives by centering their interests, stories, and histories. We emphasize creative expression as healing, positioning storytelling as data and testimony—forms of knowledge often excluded from traditional academic and public archives.
            </p>
                        
            <p>
              <a href="https://project-mend.net/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Project Mend</a> is made possible through collaboration with the{" "}
              <a href="https://www.communityalternatives.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Center for Community Alternatives</a>{" "}
              and through{" "}
              <a href="https://www.humanitiesny.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">a Humanities New York Post-Incarceration Humanities Partnership</a>, generously supported by the{" "}
              <a href="https://www.mellon.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Mellon Foundation</a>, the{" "}
              <a href="https://www.cnycorridor.net/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Central New York Humanities Corridor</a>, and{" "}
              <a href="https://cnyarts.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">CNY Arts</a>. At Syracuse University, the project has also received support from the{" "}
              <a href="https://artsandsciences.syracuse.edu/engaged-humanities/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Engaged Humanities Network</a>, the{" "}
              <a href="https://humcenter.syr.edu/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Humanities Center</a>, the{" "}
              <a href="https://lendercenter.syr.edu/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Lender Center for Social Justice</a>, the{" "}
              <a href="https://undergraduateresearch.syracuse.edu/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">SOURCE</a>,{" "}
              <a href="https://library.syracuse.edu/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Syracuse University Libraries</a>, and the{" "}
              <a href="https://artsandsciences.syracuse.edu/writing-studies-rhetoric-and-composition/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Department of Writing Studies, Rhetoric, and Composition</a>.
            </p>

            <p>
              For more information, contact Patrick W. Berry at{" "}
              <a 
                href="mailto:mend@project-mend.net" 
                className="text-primary hover:text-primary-light transition-colors underline"
              >
                mend@project-mend.net
              </a>
            </p>
          </div>

          {/* Contact Information */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="text-foreground/90 leading-relaxed">
              <p className="font-semibold"><a href="https://patrickwberry.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors underline">Patrick W. Berry</a></p>
              <p>Associate Professor</p>
              <p>Writing and Rhetoric</p>
              <p>239 HB Crouse Hall</p>
              <p>Syracuse University</p>
              <p>Syracuse, NY 13244</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
