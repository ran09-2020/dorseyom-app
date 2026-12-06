import { Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer data-ev-id="ev_03b8c80bac" className="bg-forest-dark text-white mt-8">
      <div data-ev-id="ev_c7fb16a034" className="max-w-6xl mx-auto px-4 py-6">
        
        {/* קרדיט */}
        <div data-ev-id="ev_d7fb54dc62" className="pt-4 text-center text-sm text-white/60">
          האתר תוכנן ואורגן ע״י רענן ארבל
        </div>
        
        {/* זכויות יוצרים + מייל */}
        <div data-ev-id="ev_d7fb54dc62" className="pt-2 flex items-center justify-center gap-3 text-sm text-white/60">
          <a data-ev-id="ev_6eefd75371"
          href="mailto:raanan.arbel@gmail.com"
          className="hover:text-white/80 transition-colors"
          title="שלח מייל">

            <Mail className="w-4 h-4" />
          </a>
          <span data-ev-id="ev_80478528d1">© ארבל {currentYear}</span>
        </div>
      </div>
    </footer>);

}