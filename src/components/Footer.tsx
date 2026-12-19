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

  return (
    <footer className="bg-muted mt-auto">
      <div className="container mx-auto px-4 py-8">
        <section aria-label="Newsletter sign-up" className="max-w-2xl mx-auto mb-10">
          <div className="bg-white text-foreground rounded-lg border border-border px-4 py-6 sm:p-8">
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
