import syracuseLogo from "@/assets/footer/syracuse.png";
import humanitiesNyLogo from "@/assets/footer/humanities_ny.png";
import ccaLogo from "@/assets/footer/cca.png";
import pinwheelLogo from "@/assets/footer/pinwheel.png";
import { Facebook, Instagram } from "lucide-react";
import { useEffect, useState } from "react";

const Footer = () => {
  const [newsletterUnavailable, setNewsletterUnavailable] = useState(false);

  useEffect(() => {
    // The footer stays mounted across client-side navigation. Load Constant
    // Contact only after React has rendered the inline form container.
    if (document.getElementById("signupScript")) return;

    (window as Window & { _ctct_m?: string })._ctct_m =
      "866cd1df96805df9b088085fd2a36a0e";

    const script = document.createElement("script");
    script.id = "signupScript";
    script.src = "https://static.ctctcdn.com/js/signup-form-widget/current/signup-form-widget.min.js";
    script.async = true;
    script.defer = true;
    script.onerror = () => setNewsletterUnavailable(true);
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    // Constant Contact supplies plain text; format the publication titles
    // once its asynchronously loaded description appears in the widget.
    const widget = document.querySelector(
      '[aria-label="Newsletter sign-up"] .ctct-inline-form',
    );
    if (!widget) return;

    const formatTitles = () => {
      const walker = document.createTreeWalker(widget, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const text = node.textContent ?? "";
        const phrase = "the journal Mend, our podcast Mend Fences";
        const start = text.indexOf(phrase);
        if (start === -1 || !node.parentNode) continue;

        const journal = document.createElement("em");
        journal.textContent = "Mend";
        const podcast = document.createElement("em");
        podcast.textContent = "Mend Fences";
        const replacement = document.createDocumentFragment();
        replacement.append(
          text.slice(0, start) + "the journal ",
          journal,
          ", our podcast ",
          podcast,
          text.slice(start + phrase.length),
        );
        node.parentNode.replaceChild(replacement, node);
        return;
      }
    };

    const observer = new MutationObserver(formatTitles);
    observer.observe(widget, { childList: true, subtree: true, characterData: true });
    formatTitles();
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="bg-muted mt-auto">
      <div className="container mx-auto px-4 py-8">
        <section aria-label="Newsletter sign-up" className="max-w-xl mx-auto mb-8">
          <style>{`
            /* Compact only the Constant Contact newsletter widget. */
            [aria-label="Newsletter sign-up"] #ctct_form_0 {
              padding: 12px !important;
            }
            [aria-label="Newsletter sign-up"] #ctct_form_0 h2 {
              font-size: 22px !important;
              line-height: 1.3 !important;
              margin: 0 0 8px !important;
            }
            [aria-label="Newsletter sign-up"] #ctct_form_0 p {
              margin-bottom: 12px !important;
            }
            [aria-label="Newsletter sign-up"] #ctct_form_0 input:not([type="hidden"]) {
              min-height: 40px;
              box-sizing: border-box;
            }
            [aria-label="Newsletter sign-up"] #email_address_field_0,
            [aria-label="Newsletter sign-up"] #first_name_field_0,
            [aria-label="Newsletter sign-up"] #last_name_field_0 {
              margin-bottom: 12px !important;
            }
            @media (min-width: 640px) {
              [aria-label="Newsletter sign-up"] #first_name_field_0,
              [aria-label="Newsletter sign-up"] #last_name_field_0 {
                display: inline-block !important;
                width: calc(50% - 6px) !important;
                vertical-align: top;
                box-sizing: border-box;
              }
              [aria-label="Newsletter sign-up"] #first_name_field_0 {
                margin-right: 12px !important;
              }
            }
          `}</style>
          <div className="bg-white text-foreground rounded-lg border border-border p-2 sm:p-3">
            <div
              className="ctct-inline-form"
              data-form-id="2030bb1a-ac75-43d4-ad3b-9a39640fd303"
            />
            {newsletterUnavailable && (
              <p className="text-sm text-muted-foreground">
                The newsletter form could not load. Please{" "}
                <a href="mailto:mend@project-mend.net" className="text-primary underline">
                  contact Project Mend
                </a>{" "}
                to learn how to subscribe.
              </p>
            )}
          </div>
        </section>

        {/* Partner Logos with Social Media */}
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 mb-8">
          {/* Social Media - Left Side */}
          <div className="flex flex-col items-center gap-3">
            <span className="text-sm font-semibold text-foreground uppercase tracking-wider">Connect With Us</span>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=100089772678410"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://www.instagram.com/mend_syracuse/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Divider - Desktop Only */}
          <div className="hidden lg:block h-20 w-px bg-border"></div>

          {/* Partner Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8">
            <img 
              src={syracuseLogo} 
              alt="Syracuse University" 
              className="h-16 w-auto object-contain"
            />
            <img 
              src={humanitiesNyLogo} 
              alt="Humanities New York" 
              className="h-16 w-auto object-contain"
            />
            <img 
              src={ccaLogo} 
              alt="Center for Community Alternatives" 
              className="h-16 w-auto object-contain"
            />
            <img 
              src={pinwheelLogo} 
              alt="Partner Logo" 
              className="h-16 w-auto object-contain"
            />
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground border-t border-border pt-6">
          <p>© {new Date().getFullYear()} Project Mend. All rights reserved.</p>
          <a 
            href="mailto:mend@project-mend.net" 
            className="hover:text-primary transition-colors"
            aria-label="Email us"
          >
            mend@project-mend.net
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
