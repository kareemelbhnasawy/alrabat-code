import Button from "./Button";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white text-sm font-bold">
              AS
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                ALRABAT SE
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                THE BOND OF SUCCESS
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-400">
            Specialized engineering in piling and foundations across the UAE, delivering
            trust, detail, and enduring partnerships.
          </p>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <span>LinkedIn</span>
            <span>Instagram</span>
            <span>Youtube</span>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>About Us</li>
            <li>Leadership</li>
            <li>Safety & Quality</li>
            <li>Careers</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Divisions</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>Foundations</li>
            <li>Ground Improvement</li>
            <li>Infrastructure</li>
            <li>Marine</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Stay in Touch</p>
          <p className="mt-4 text-sm text-slate-400">
            Subscribe for project updates and technical insights.
          </p>
          <div className="mt-4 flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Button variant="primary" className="whitespace-nowrap px-4 py-2">
              Join
            </Button>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 px-6 py-6 text-center text-xs text-slate-500">
        (c) 2025 ALRABAT SE. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
