import { motion } from 'framer-motion';


export default function CharlieADS() {
  const services = [
    {
      title: 'Performance Marketing',
      desc: 'ROI-focused campaigns across Meta, Google, YouTube, and LinkedIn to drive measurable growth.',
    },
    {
      title: 'Brand Strategy',
      desc: 'Positioning, messaging, and creative direction that helps brands stand out in competitive markets.',
    },
    {
      title: 'Creative Production',
      desc: 'High-converting ad creatives, reels, landing pages, and visual storytelling tailored for modern audiences.',
    },
    {
      title: 'Social Media Growth',
      desc: 'Content strategy and audience engagement designed to increase visibility and brand loyalty.',
    },
    {
      title: 'Influencer & Trader Growth',
      desc: 'We help influencers, trading communities, and creators grow faster with targeted audience acquisition and viral marketing systems.',
    },
    {
      title: 'Graphic Designing',
      desc: 'Premium logos, social media creatives, ad banners, thumbnails, brand kits, and high-converting visual designs.',
    },
    {
      title: 'Telegram Ads & Promotions',
      desc: 'Boost your Telegram channels, groups, communities, and crypto projects with targeted Telegram advertising and promotion campaigns.',
    },
    {
      title: 'Website Designing & Development',
      desc: 'Modern, high-converting, responsive websites designed for brands, influencers, traders, startups, and businesses.',
    },
    {
      title: 'Video Editing & Motion Graphics',
      desc: 'Professional reels, ad creatives, promo videos, cinematic edits, animations, and viral short-form content editing.',
    },
  ];

  const stats = [
    { number: '250+', label: 'Campaigns Managed' },
    { number: '95%', label: 'Client Retention' },
    { number: '10M+', label: 'Ad Spend Optimized' },
    { number: '5X', label: 'Average ROAS' },
  ];

  const testimonials = [
    {
      name: 'Crypto Creator',
      review: 'Charlie ADS helped us scale our Telegram community and influencer reach faster than expected.',
    },
    {
      name: 'Trading Mentor',
      review: 'Professional creatives, powerful ad campaigns, and real audience growth with high engagement.',
    },
    {
      name: 'Ecommerce Brand',
      review: 'Our ROAS improved massively after working with Charlie ADS marketing systems.',
    },
  ];

  const features = [
    'Telegram Channel Promotions',
    '24/7 Client Support',
    'Viral Content Strategy',
    'Advanced Ad Scaling',
    'Audience Growth Systems',
    'Professional Branding',
    'Website Development',
    'Video Editing & Reels',
    'Conversion Optimization',
  ];

  const faqs = [
    {
      q: 'Is ad budget included in pricing?',
      a: 'No. Pricing only includes campaign setup, management, optimization, and scaling services.',
    },
    {
      q: 'Which platforms do you support?',
      a: 'We support Meta Ads, Google Ads, Telegram Ads, influencer marketing, and branding campaigns.',
    },
    {
      q: 'Do you provide Telegram promotions?',
      a: 'Yes. We provide Telegram ads, channel promotions, and audience growth campaigns.',
    },
    {
      q: 'How fast can campaigns start?',
      a: 'Most campaigns can begin within 24–48 hours after confirmation.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,140,0,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_30%)]"></div>

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-black tracking-wide">
            Charlie <span className="text-orange-400">ADS</span>
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#services" className="hover:text-orange-400 transition">Services</a>
          <a href="#about" className="hover:text-orange-400 transition">About</a>
          <a href="#results" className="hover:text-orange-400 transition">Results</a>
          <a href="#contact" className="hover:text-orange-400 transition">Contact</a>
        </nav>

        <button className="bg-orange-500 hover:bg-orange-400 transition px-5 py-2 rounded-full text-sm font-semibold shadow-lg shadow-orange-500/30">
          Book Strategy Call
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pt-16 pb-24 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300 mb-6 backdrop-blur-sm">
            🚀 Growth Agency For Brands, Influencers & Traders
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
            We Build
            <span className="block text-orange-400 animate-pulse">Digital Empires That Scale.</span>
          </h2>

          <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-xl">
            Charlie ADS helps brands, influencers, traders, startups, and creators grow faster through premium marketing, viral content strategies, performance ads, and powerful digital branding.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="https://t.me/CharlieADS"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-orange-400 px-7 py-4 rounded-2xl font-semibold transition shadow-2xl shadow-orange-500/30 inline-flex items-center"
            >
              Get Started
            </a>

            <a
              href="https://t.me/+qMyfHGxRFnYwYTY9"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 hover:border-orange-400 hover:text-orange-400 px-7 py-4 rounded-2xl font-semibold transition bg-white/5 backdrop-blur-sm inline-flex items-center"
            >
              View Portfolio
            </a>
          </motion.div>

          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href="https://t.me/CharlieADS"
              target="_blank"
              className="flex items-center gap-2 bg-[#229ED9] hover:scale-105 transition-all px-6 py-3 rounded-2xl font-semibold shadow-lg"
            >
              📩 Telegram @CharlieADS
            </a>

            <a
              href="https://wa.me/917742798790"
              target="_blank"
              className="flex items-center gap-2 bg-green-500 hover:scale-105 transition-all px-6 py-3 rounded-2xl font-semibold shadow-lg text-black"
            >
              💬 WhatsApp 7742798790
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 backdrop-blur-sm hover:border-orange-400 hover:text-orange-400 transition"
              >
                ✦ {feature}
              </motion.div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm"
              >
                <div className="text-3xl font-black text-orange-400">{item.number}</div>
                <div className="text-sm text-gray-400 mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Card */}
        <div className="relative">
          <div className="absolute -inset-5 bg-orange-500/20 blur-3xl rounded-full"></div>

          <div className="relative bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gray-400 text-sm">Campaign Growth</p>
                <h3 className="text-3xl font-bold mt-2">+487% ROI</h3>
              </div>

              <div className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold border border-orange-500/30">
                Live Analytics
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
                <div className="flex justify-between text-sm text-gray-300 mb-2">
                  <span>Meta Ads</span>
                  <span>92%</span>
                </div>

                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '92%' }}
                    transition={{ duration: 1 }}
                    className="h-full bg-orange-400 rounded-full"
                  />
                </div>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
                <div className="flex justify-between text-sm text-gray-300 mb-2">
                  <span>Google Ads</span>
                  <span>84%</span>
                </div>

                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '84%' }}
                    transition={{ duration: 1.2 }}
                    className="h-full bg-white rounded-full"
                  />
                </div>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
                <div className="flex justify-between text-sm text-gray-300 mb-2">
                  <span>Telegram Ads</span>
                  <span>96%</span>
                </div>

                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '96%' }}
                    transition={{ duration: 1.4 }}
                    className="h-full bg-[#229ED9] rounded-full"
                  />
                </div>
              </div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7 }}
                className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-3xl p-7 text-black"
              >
                <h4 className="text-2xl font-black">Your Growth Partner</h4>
                <p className="mt-2 text-black/80 leading-relaxed">
                  From strategy to execution, Charlie ADS creates marketing systems designed for long-term scale.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-orange-400 font-semibold tracking-wide uppercase">
            Our Services
          </p>
          <h3 className="text-4xl md:text-5xl font-black mt-4">
            Marketing That Delivers Results
          </h3>
          <p className="text-gray-400 mt-6 text-lg">
            We combine strategy, creativity, and performance analytics to help businesses dominate online.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 hover:border-orange-400/40 rounded-3xl p-8 transition duration-500 backdrop-blur-sm hover:-translate-y-3 hover:rotate-1 hover:shadow-2xl hover:shadow-orange-500/20 animate-in fade-in relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-orange-500/10 to-transparent"></div>
              <div className="relative w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center text-2xl mb-6 border border-orange-500/20 group-hover:scale-110 transition">
                ✦
              </div>

              <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
              <p className="text-gray-400 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 px-8 py-24 bg-white/5 border-y border-white/10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-orange-400 font-semibold uppercase tracking-wider">
              About Charlie ADS
            </p>

            <h3 className="text-4xl md:text-5xl font-black mt-5 leading-tight">
              Creative Marketing With Performance & Viral Growth At The Core
            </h3>

            <p className="text-gray-300 mt-7 leading-relaxed text-lg">
              Charlie ADS is a premium marketing agency focused on helping brands grow through powerful storytelling, precision targeting, and scalable ad systems.
            </p>

            <p className="text-gray-400 mt-5 leading-relaxed">
              We work with startups, eCommerce brands, influencers, traders, creators, and modern businesses that want a competitive edge in digital marketing and audience growth.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-8">
              <h4 className="text-5xl font-black text-orange-400">7+</h4>
              <p className="mt-3 text-gray-400">Years of Experience</p>
            </div>

            <div className="bg-orange-500 rounded-3xl p-8 text-black">
              <h4 className="text-5xl font-black">120+</h4>
              <p className="mt-3 text-black/80">Brands Scaled</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 col-span-2">
              <h4 className="text-3xl font-bold">Focused on Results</h4>
              <p className="text-gray-400 mt-4 leading-relaxed">
                Every campaign we launch is optimized using data, creative testing, and audience insights to maximize conversions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-orange-400 uppercase tracking-[0.3em] text-sm font-semibold">
            Social Proof
          </p>

          <h3 className="text-4xl md:text-5xl font-black mt-5">
            Trusted By Influencers, Traders & Brands
          </h3>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-relaxed">
            We help creators and businesses grow through viral marketing, audience expansion, premium branding, and high-converting campaigns.
          </p>
        </div>

        <div className="text-center max-w-4xl mx-auto mb-10 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
          <p className="text-lg text-gray-300 leading-relaxed">
            These prices are only our professional fees for setting up, managing, optimizing, and scaling your advertising campaigns based on the package duration you choose. Ad budget is separate and depends on your campaign goals.
            <br /><br />
            Telegram channel ad demos are also available. Expected lead quality is genuine and targeted. Average campaigns may generate around 10 to 15 genuine leads depending on your niche, audience, and campaign setup. Purchases or course sales are not guaranteed, but the audience delivered will be real and relevant.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-orange-400/40 transition"
            >
              <div className="text-orange-400 text-4xl mb-5">★★★★★</div>
              <p className="text-gray-300 leading-relaxed">
                {item.review}
              </p>

              <div className="mt-6 text-white font-semibold">
                — {item.name}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-white/5 to-orange-500/10 border border-orange-400/20 rounded-[36px] p-10 text-center backdrop-blur-sm">
          <h4 className="text-3xl font-black">
            Want To See Real Results & Proofs?
          </h4>

          <p className="text-gray-400 mt-5 text-lg max-w-2xl mx-auto leading-relaxed">
            Join our Telegram proof channel to check Telegram ad results, audience growth, viral campaigns, influencer promotions, testimonials, and live updates from Charlie ADS.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-5">
            <a
              href="https://t.me/+qMyfHGxRFnYwYTY9"
              target="_blank"
              className="bg-[#229ED9] hover:scale-105 transition-all px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-2xl shadow-[#229ED9]/20"
            >
              🚀 Join Proof Channel
            </a>

            <a
              href="https://t.me/+qMyfHGxRFnYwYTY9"
              target="_blank"
              className="border border-white/20 hover:border-orange-400 px-8 py-4 rounded-2xl font-semibold transition"
            >
              Check Proofs & Results
            </a>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-orange-400 uppercase tracking-[0.3em] text-sm font-semibold">
            Results & Performance
          </p>

          <h3 className="text-4xl md:text-5xl font-black mt-5">
            Real Growth Campaign Results
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: '+12K Telegram Members',
              desc: 'Generated targeted Telegram growth within 30 days using optimized promotion campaigns.',
            },
            {
              title: '4.7X ROAS',
              desc: 'Scaled ad campaigns for brands and trading communities with profitable returns.',
            },
            {
              title: '2M+ Ad Reach',
              desc: 'Massive impressions and audience reach through Meta, Google, and Telegram ads.',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
            >
              <h4 className="text-3xl font-black text-orange-400">{item.title}</h4>
              <p className="mt-5 text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-orange-400 uppercase tracking-[0.3em] text-sm font-semibold">
            Telegram Ads Pricing
          </p>

          <h3 className="text-4xl md:text-5xl font-black mt-5">
            Flexible Promotion Packages
          </h3>

          <p className="text-gray-400 mt-6 text-lg max-w-3xl mx-auto">
            Affordable Meta Ads, Google Ads, and marketing campaign management packages with discounted long-term plans for creators, influencers, traders, Telegram channels, and brands. Telegram Ads pricing may slightly increase depending on targeting and niche competition.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              duration: '1 Week',
              usd: '$8',
              inr: '₹670',
              desc: 'Starter Telegram promotion package for small creators and traders.',
            },
            {
              duration: '2 Weeks',
              usd: '$14',
              inr: '₹1,170',
              desc: 'Better reach and audience targeting with discounted pricing.',
            },
            {
              duration: '3 Weeks',
              usd: '$19',
              inr: '₹1,590',
              desc: 'Ideal for growing communities and influencer campaigns.',
            },
            {
              duration: '1 Month',
              usd: '$24',
              inr: '₹2,000',
              desc: 'Consistent Telegram growth with advanced promotion strategies.',
            },
            {
              duration: '6 Months',
              usd: '$99',
              inr: '₹8,250',
              desc: 'Massive discount for long-term Telegram and influencer growth.',
            },
            {
              duration: '1 Year',
              usd: '$179',
              inr: '₹14,900',
              desc: 'Premium yearly scaling package with maximum discounts and support.',
            },
          ].map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`rounded-3xl p-8 border backdrop-blur-sm transition relative overflow-hidden ${
                index === 5
                  ? 'bg-gradient-to-b from-orange-500 to-orange-400 text-black border-orange-400 shadow-2xl shadow-orange-500/20'
                  : 'bg-white/5 border-white/10 hover:border-orange-400/40'
              }`}
            >
              {index >= 3 && (
                <div className="absolute top-4 right-4 bg-green-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                  DISCOUNT
                </div>
              )}

              <h4 className="text-3xl font-black">{plan.duration}</h4>

              <div className="mt-6">
                <div className="text-5xl font-black">{plan.usd}</div>
                <div className="mt-2 text-lg opacity-80">{plan.inr}</div>
              </div>

              <p className="mt-6 leading-relaxed opacity-80">
                {plan.desc}
              </p>

              <a
                href="https://wa.me/917742798790"
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex px-6 py-3 rounded-2xl font-semibold transition ${
                  index === 5
                    ? 'bg-black text-white hover:opacity-90'
                    : 'bg-orange-500 hover:bg-orange-400 text-white'
                }`}
              >
                Start Campaign
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-orange-400 uppercase tracking-[0.3em] text-sm font-semibold">
            FAQ
          </p>

          <h3 className="text-4xl md:text-5xl font-black mt-5">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-6">
          {faqs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-7 backdrop-blur-sm"
            >
              <h4 className="text-xl font-bold">{item.q}</h4>
              <p className="mt-4 text-gray-400 leading-relaxed">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      {/* Why Choose Us */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-orange-400 uppercase tracking-[0.3em] text-sm font-semibold">
            Why Charlie ADS
          </p>

          <h3 className="text-4xl md:text-5xl font-black mt-5">
            Built For Modern Digital Growth & Telegram Advertising
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
          >
            <div className="text-5xl mb-5">📈</div>
            <h4 className="text-2xl font-bold mb-4">Growth Focused</h4>
            <p className="text-gray-400 leading-relaxed">
              Every campaign is optimized for audience growth, engagement, and long-term scalability.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="bg-gradient-to-b from-orange-500 to-orange-400 text-black rounded-3xl p-8 shadow-2xl shadow-orange-500/20"
          >
            <div className="text-5xl mb-5">🔥</div>
            <h4 className="text-2xl font-black mb-4">Viral Marketing</h4>
            <p className="leading-relaxed text-black/80">
              We create campaigns and content strategies designed to go viral and maximize reach.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
          >
            <div className="text-5xl mb-5">🎯</div>
            <h4 className="text-2xl font-bold mb-4">Targeted Results</h4>
            <p className="text-gray-400 leading-relaxed">
              Advanced audience targeting and data-driven systems to increase conversions and sales.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="relative z-10 max-w-5xl mx-auto px-8 py-28 text-center">
        <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-[40px] p-12 md:p-16 shadow-2xl shadow-orange-500/20">
          <p className="uppercase tracking-[0.3em] text-black/70 text-sm font-semibold">
            Ready To Scale?
          </p>

          <h3 className="text-4xl md:text-6xl font-black text-black mt-6 leading-tight">
            Let’s Grow Your Brand With Charlie ADS
          </h3>

          <p className="text-black/80 mt-6 text-lg max-w-2xl mx-auto leading-relaxed">
            Partner with a marketing agency that combines creativity, data, and performance to unlock your next level of growth.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://t.me/CharlieADS"
              target="_blank"
              className="bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition flex items-center gap-2"
            >
              📩 Telegram Contact
            </a>

            <a
              href="https://wa.me/917742798790"
              target="_blank"
              className="bg-green-500 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition flex items-center gap-2"
            >
              💬 WhatsApp Now
            </a>
            <a
              href="https://wa.me/917742798790"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:opacity-90 transition inline-flex items-center"
            >
              Schedule Consultation
            </a>

            <a
              href="https://t.me/CharlieADS"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black/20 text-black px-8 py-4 rounded-2xl font-semibold hover:bg-black hover:text-white transition inline-flex items-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* Floating Contact Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <a
          href="https://wa.me/917742798790"
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-2xl shadow-2xl hover:scale-110 transition"
        >
          💬
        </a>

        <a
          href="https://t.me/CharlieADS"
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 rounded-full bg-[#229ED9] flex items-center justify-center text-2xl shadow-2xl hover:scale-110 transition"
        >
          ✈️
        </a>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-black/80 backdrop-blur-xl border-t border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-lg">Ready To Scale Your Brand?</h4>
          <p className="text-sm text-gray-400">Free consultation available for serious clients.</p>
        </div>

        <div className="flex gap-4">
          <a
            href="https://wa.me/917742798790"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
          >
            WhatsApp
          </a>

          <a
            href="https://t.me/CharlieADS"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#229ED9] px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
          >
            Telegram
          </a>
        </div>
      </div>

      <footer className="relative z-10 border-t border-white/10 py-10 px-8 bg-black/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400">
          <p>
            © 2026 Charlie ADS. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm flex-wrap">
            <a href="#" className="hover:text-orange-400 transition">Instagram</a>
            <a href="#" className="hover:text-orange-400 transition">LinkedIn</a>
            <a href="#" className="hover:text-orange-400 transition">Twitter</a>
            <a href="https://t.me/+qMyfHGxRFnYwYTY9" target="_blank" className="hover:text-orange-400 transition">Proof Channel</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
