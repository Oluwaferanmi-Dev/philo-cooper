export default function ContactPage() {
  return (
    <div className="pt-32 px-4 sm:px-12 min-h-[80vh] flex flex-col justify-center pb-20">
      <div className="max-w-2xl">
        <h1 className="font-display text-5xl sm:text-7xl text-off-white mb-12">
          CONTACT
        </h1>
        
        <div className="font-mono text-sm sm:text-base space-y-12">
          
          <div>
            <h2 className="text-mid-gray tracking-widest uppercase mb-4 text-xs">Direct Bookings & Inquiries</h2>
            <a 
              href="mailto:hello@philocooper.com" 
              className="text-off-white hover:text-rust transition-colors duration-300 text-lg sm:text-2xl"
            >
              hello@philocooper.com
            </a>
          </div>

          <div>
            <h2 className="text-mid-gray tracking-widest uppercase mb-4 text-xs">Socials</h2>
            <ul className="space-y-4">
              <li>
                <a 
                  href="https://instagram.com/philocooper" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-off-white hover:text-rust transition-colors duration-300"
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <a 
                  href="https://tiktok.com/@philocooper" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-off-white hover:text-rust transition-colors duration-300"
                >
                  TikTok ↗
                </a>
              </li>
              <li>
                <a 
                  href="https://models.com/models/philo-cooper" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-off-white hover:text-rust transition-colors duration-300"
                >
                  Models.com ↗
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
