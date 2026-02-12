import { Clock, MapPin, Menu } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import MenuPage from './pages/MenuPage';
import DrinksPage from './pages/DrinksPage';

type Language = 'en' | 'fr';
type Page = 'home' | 'menu' | 'drinks';

const translations = {
  en: {
    nav: {
      menu: 'Menu',
      drinks: 'Drinks',
      contactUs: 'Contact Us',
      location: 'Location'
    },
    hero: {
      subtitle: 'Handroll Bar',
      title: 'MŌTTŌ',
      description: 'Where Every Handroll Is a Moment.\nMade Fresh, Just for You.',
      cta: 'Explore Menu',
      notice: 'Walk-ins only · No reservations'
    },
    about: {
      label: 'Our Philosophy',
      title: 'Crafted at the speed of perfection',
      p1: 'At MŌTTŌ, we believe the best handroll is made in your hands crisp nori, warm rice, pristine fish. Nothing premade. Nothing waiting under glass.',
      p2: 'Each handroll is crafted to order by artisans who\'ve dedicated years to their craft. The rice is seasoned at body temperature. The nori crackles. The fish melts on your tongue.',
      p3: 'This is the handroll as it was meant to be: immediate, intimate, alive.',
      daily: 'Daily Selection',
      dailyDesc: 'We source fish from trusted suppliers each morning. What you see on today\'s menu won\'t be here tomorrow only what\'s perfect right now.',
      madeToOrder: 'Made to Order',
      madeToOrderDesc: 'Your handroll is assembled the moment you order it. The nori stays crisp. The fish stays cold. The experience stays unforgettable.',
      walkIn: 'Walk-In Only',
      walkInDesc: 'We don\'t take reservations because we can\'t predict perfection. Come when the craving strikes. Good things come to those who wait.'
    },
    menu: {
      title: 'Menu',
      crudo: 'Crudo',
      salmon: 'ponzu truffle sauce, bubu arare, chili garlic, green onion',
      tuna: 'ponzu sauce, sesame seed, wasabi relish, green onion',
      albacore: 'yuzu jalapeño dressing, cashew relish, ginger scallion, cilantro oil',
      hamachi: 'yuzu soy, cilantro oil, jalapeños, micro cilantro',
      sets: 'Sets',
      handRolls: 'Handrolls',
      nigiri: 'Nigiri',
      saladsAndSoup: 'Salads & Soup',
      drinks: 'Drinks',
      signatureCocktails: 'Signature Cocktails',
      classicCocktails: 'Classic Cocktails',
      beer: 'Beer',
      mocktails: 'Mocktails',
      nonAlcoholic: 'Non Alcoholic',
      sweets: 'Sweets'
    },
    howItWorks: {
      label: 'The Experience',
      title: 'How it works',
      step1Title: 'Arrive',
      step1Desc: 'Walk in when the craving strikes. Our intimate space seats 19 at the bar. First come, first served.',
      step2Title: 'Order',
      step2Desc: 'Choose from our daily selection. Discover today\'s special fresh catch and seasonal highlights.',
      step3Title: 'Savor',
      step3Desc: 'Watch your handroll come to life. Eat it immediately while the nori still crackles.'
    },
    walkInNotice: {
      title: 'No reservations. No exceptions.',
      description: 'We believe the best meals can\'t be scheduled. Our doors are open, our seats are limited, and every night is first-come, first-served. The wait is part of the ritual and it\'s always worth it.'
    },
    visit: {
      title: 'Visit us',
      location: 'Our location',
      address: '473 R. Saint-François-Xavier\nMontreal, Quebec H2Y 2T1',
      hours: 'Hours',
      schedule: 'Monday: Closed\nTuesday to Friday: 12:00 PM - 3:00 PM & 6:00 PM - 11:00 PM\nSaturday to Sunday: 5:00 PM - 11:00 PM',
      ctaTitle: 'Ready to experience MŌTTŌ?',
      ctaDesc: 'Tonight\'s fish won\'t be here tomorrow. Tonight\'s seat might not be available in an hour. Come now. Taste what fresh really means.',
      callBtn: 'Call for Current Wait Time',
      directionsBtn: 'Get Directions'
    },
    footer: {
      subtitle: 'Handroll Bar · Walk-ins Only',
      copyright: '© 2025 MŌTTŌ HandRoll Bar. Every roll is a moment.'
    },
    reviews: {
      title: 'Google Reviews',
      subtitle: 'Loved by our community',
      readMore: 'Read more reviews on Google'
    }
  },
  fr: {
    nav: {
      menu: 'Menu',
      drinks: 'Boissons',
      contactUs: 'Nous Contacter',
      location: 'Localisation'
    },
    hero: {
      subtitle: 'Bar à Handroll',
      title: 'MŌTTŌ',
      description: 'Chaque Handroll Est Un Moment.\nPréparé Frais, Juste Pour Vous.',
      cta: 'Explorer le Menu',
      notice: 'Sans réservation uniquement · Pas de réservations'
    },
    about: {
      label: 'Notre Philosophie',
      title: 'Créé à la vitesse de la perfection',
      p1: 'Chez MŌTTŌ, nous croyons que le meilleur temaki est fait dans vos mains nori croustillant, riz chaud, poisson immaculé. Rien de préfabriqué. Rien qui attend sous verre.',
      p2: 'Chaque temaki est préparé sur commande par des artisans qui ont consacré des années à leur métier. Le riz est assaisonné à température corporelle. Le nori crépite. Le poisson fond sur votre langue.',
      p3: 'C\'est le temaki tel qu\'il devait être: immédiat, intime, vivant.',
      daily: 'Sélection Quotidienne',
      dailyDesc: 'Nous nous approvisionnons en poisson auprès de fournisseurs de confiance chaque matin. Ce que vous voyez sur le menu d\'aujourd\'hui ne sera pas là demain seulement ce qui est parfait maintenant.',
      madeToOrder: 'Préparé Sur Commande',
      madeToOrderDesc: 'Votre temaki est assemblé au moment où vous le commandez. Le nori reste croustillant. Le poisson reste froid. L\'expérience reste inoubliable.',
      walkIn: 'Sans Réservation',
      walkInDesc: 'Nous ne prenons pas de réservations car nous ne pouvons pas prédire la perfection. Venez quand l\'envie vous prend. Les bonnes choses arrivent à ceux qui attendent.'
    },
    menu: {
      title: 'Menu',
      crudo: 'Crudo',
      salmon: 'sauce ponzu truffe, bubu arare, ail piment, oignon vert',
      tuna: 'sauce ponzu, graines de sésame, relish wasabi, oignon vert',
      albacore: 'vinaigrette yuzu jalapeño, relish de cajou, gingembre échalote, huile de coriandre',
      hamachi: 'soja yuzu, huile de coriandre, jalapeños, micro coriandre',
      sets: 'Ensembles',
      handRolls: 'Handrolls',
      nigiri: 'Nigiri',
      saladsAndSoup: 'Salades & Soupe',
      drinks: 'Boissons',
      signatureCocktails: 'Cocktails Signature',
      classicCocktails: 'Cocktails Classiques',
      beer: 'Bière',
      mocktails: 'Cocktails Sans Alcool',
      nonAlcoholic: 'Sans Alcool',
      sweets: 'Desserts'
    },
    howItWorks: {
      label: 'L\'Expérience',
      title: 'Comment ça marche',
      step1Title: 'Arrivez',
      step1Desc: 'Entrez quand l\'envie vous prend. Notre espace intime compte 19 places au bar. Premier arrivé, premier servi.',
      step2Title: 'Commandez',
      step2Desc: 'Choisissez parmi notre sélection quotidienne. Découvrez les prises fraîches spéciales du jour et les spécialités de saison.',
      step3Title: 'Savourez',
      step3Desc: 'Regardez votre handroll prendre vie. Mangez-le immédiatement pendant que le nori crépite encore.'
    },
    walkInNotice: {
      title: 'Pas de réservations. Aucune exception.',
      description: 'Nous croyons que les meilleurs repas ne peuvent pas être programmés. Nos portes sont ouvertes, nos places sont limitées, et chaque soir est premier arrivé, premier servi. L\'attente fait partie du rituel et elle en vaut toujours la peine.'
    },
    visit: {
      title: 'Venez nous voir',
      location: 'Localisation',
      address: '473 R. Saint-François-Xavier\nMontreal, Quebec H2Y 2T1',
      hours: 'Heures',
      schedule: 'Lundi: Fermé\nMardi au Vendredi: 12h00 - 15h00 & 18h00 - 23h00\nSamedi au Dimanche: 17h00 - 23h00',
      ctaTitle: 'Prêt à découvrir MŌTTŌ?',
      ctaDesc: 'Le poisson de ce soir ne sera pas là demain. La place de ce soir pourrait ne pas être disponible dans une heure. Venez maintenant. Goûtez ce que signifie vraiment frais.',
      callBtn: 'Appeler pour le Temps d\'Attente',
      directionsBtn: 'Obtenir l\'Itinéraire'
    },
    footer: {
      subtitle: 'Bar à Handroll · Sans Réservation Uniquement',
      copyright: '© 2025 BAR MŌTTŌ. Chaque temaki est un moment.'
    },
    reviews: {
      title: 'Avis Google',
      subtitle: 'Appréciés par notre communauté',
      readMore: 'Lire plus d\'avis sur Google'
    }
  }
};

const heroImages = [
  'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYeUhn4AivEODsqNQrI6hzjYv3Tbgd2w5Z4xpJ',
  'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYjUPM0DmtZC4ri1sejBnQJf8mV3YgTKH7yqWx',
  'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYwuniFHqGBa1WzYjAJgbMCnKfVic946exP2Id',
  'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYTepbT6Ld2rOenjAqxuFy48QEYTfbStz37PLW'
];

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const t = translations[language];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMenuDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const goHome = () => {
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
    setMenuDropdownOpen(false);
    window.scrollTo(0, 0);
  };

  const scrollToSection = (sectionId: string) => {
    setMenuDropdownOpen(false);
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 0);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-zinc-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white z-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-3 flex justify-between items-center">
          <button
            onClick={goHome}
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <img
              src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYbEU9zLFiLDFyHB3fazbuXxTMsSe6d7UgPK8V"
              alt="MŌTTŌ"
              className="h-20 sm:h-28 w-auto object-contain"
            />
          </button>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex gap-2 text-xs">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 ${language === 'en' ? 'text-[#550015] font-medium' : 'text-zinc-400 hover:text-zinc-600'} transition-colors`}
              >
                EN
              </button>
              <span className="text-zinc-300">|</span>
              <button
                onClick={() => setLanguage('fr')}
                className={`px-2 py-1 ${language === 'fr' ? 'text-[#550015] font-medium' : 'text-zinc-400 hover:text-zinc-600'} transition-colors`}
              >
                FR
              </button>
            </div>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setMenuDropdownOpen(!menuDropdownOpen)}
                className="p-2 hover:text-[#550015] transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
              {menuDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white border border-zinc-200 shadow-lg min-w-[180px] rounded-sm">
                  <button
                    onClick={() => navigateToPage('menu')}
                    className="block w-full text-left px-4 py-3 hover:bg-neutral-50 hover:text-[#550015] transition-colors text-sm tracking-wider"
                  >
                    {t.nav.menu}
                  </button>
                  <button
                    onClick={() => navigateToPage('drinks')}
                    className="block w-full text-left px-4 py-3 hover:bg-neutral-50 hover:text-[#550015] transition-colors border-t border-zinc-200 text-sm tracking-wider"
                  >
                    {t.nav.drinks}
                  </button>
                  <button
                    onClick={() => scrollToSection('location')}
                    className="block w-full text-left px-4 py-3 hover:bg-neutral-50 hover:text-[#550015] transition-colors border-t border-zinc-200 text-sm tracking-wider"
                  >
                    {t.nav.contactUs}
                  </button>
                  <button
                    onClick={() => scrollToSection('location')}
                    className="block w-full text-left px-4 py-3 hover:bg-neutral-50 hover:text-[#550015] transition-colors border-t border-zinc-200 text-sm tracking-wider"
                  >
                    {t.nav.location}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {currentPage === 'menu' ? (
        <MenuPage language={language} />
      ) : currentPage === 'drinks' ? (
        <DrinksPage language={language} />
      ) : (
      <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 overflow-hidden">
          {heroImages.map((img, index) => (
            <img
              key={`${img}-${index === currentImageIndex ? currentImageIndex : ''}`}
              src={img}
              alt="Hand Roll"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-2000 ${
                index === currentImageIndex ? `opacity-100 ${index === 3 ? 'hero-zoom-animation-extended' : 'hero-zoom-animation'}` : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto py-20">
          <img
            src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYTUOH4HLd2rOenjAqxuFy48QEYTfbStz37PLW"
            alt="MŌTTŌ"
            className="h-40 sm:h-56 md:h-64 w-auto object-contain mx-auto mb-10"
          />
          <button
            onClick={() => navigateToPage('menu')}
            className="inline-block px-10 py-4 bg-[#550015] hover:bg-[#6d0019] transition-all text-white tracking-widest text-sm uppercase font-light"
          >
            {t.hero.cta}
          </button>
          <div className="mt-8 text-white/80 text-sm font-light tracking-wide">
            {t.hero.notice}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <div>
              <p className="text-[#550015] text-xs tracking-[0.3em] uppercase mb-6 font-light">
                {t.about.label}
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight mb-8 leading-tight text-zinc-900">
                {t.about.title}
              </h2>
              <div className="space-y-6 text-zinc-600 leading-relaxed font-light">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
                <p className="text-[#550015] italic font-normal">
                  {t.about.p3}
                </p>
              </div>
            </div>
            <div className="space-y-8 pt-24">
              <div className="border-l-2 border-[#550015] pl-6 py-2">
                <h3 className="text-lg sm:text-xl mb-3 text-[#550015] font-light">{t.about.daily}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed font-light">
                  {t.about.dailyDesc}
                </p>
              </div>
              <div className="border-l-2 border-[#550015] pl-6 py-2">
                <h3 className="text-lg sm:text-xl mb-3 text-[#550015] font-light">{t.about.madeToOrder}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed font-light">
                  {t.about.madeToOrderDesc}
                </p>
              </div>
              <div className="border-l-2 border-[#550015] pl-6 py-2">
                <h3 className="text-lg sm:text-xl mb-3 text-[#550015] font-light">{t.about.walkIn}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed font-light">
                  {t.about.walkInDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#550015] text-xs tracking-[0.3em] uppercase mb-4 font-light">
              {t.howItWorks.label}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight mb-4 text-zinc-900">
              {t.howItWorks.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="mx-auto mb-6 overflow-hidden h-64 sm:h-80">
                <img
                  src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYP3TKtReyTe2sm1Vvi3aK0LnMOhgDCAWER65X"
                  alt="Fresh ingredients"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl mb-4 font-light">{t.howItWorks.step1Title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed font-light">
                {t.howItWorks.step1Desc}
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 overflow-hidden h-64 sm:h-80">
                <img
                  src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYPM64wjyTe2sm1Vvi3aK0LnMOhgDCAWER65Xf"
                  alt="Handroll preparation"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl mb-4 font-light">{t.howItWorks.step2Title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed font-light">
                {t.howItWorks.step2Desc}
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 overflow-hidden h-64 sm:h-80">
                <img
                  src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYkwIroIW86hW95ZFJaXrviR3sdwtjECneQqL1"
                  alt="Finished handroll"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl mb-4 font-light">{t.howItWorks.step3Title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed font-light">
                {t.howItWorks.step3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Walk-In Notice */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-[#550015]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-light mb-4 text-white">{t.walkInNotice.title}</h2>
          <p className="text-white/90 leading-relaxed max-w-2xl mx-auto font-light">
            {t.walkInNotice.description}
          </p>
        </div>
      </section>

      {/* Visit / Location & Hours Section */}
      <section id="location" className="py-16 sm:py-24 px-4 sm:px-6 bg-neutral-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <div id="hours">
              <h2 className="text-3xl sm:text-4xl font-extralight mb-10 text-zinc-900">{t.visit.title}</h2>
              <div className="space-y-8 text-zinc-600">
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-[#550015] flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-zinc-900 mb-2 font-light">{t.visit.location}</div>
                    <div className="text-sm font-light leading-relaxed whitespace-pre-line">
                      {t.visit.address}
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-[#550015] flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-zinc-900 mb-2 font-light">{t.visit.hours}</div>
                    <div className="text-sm font-light leading-relaxed whitespace-pre-line">
                      {t.visit.schedule}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-zinc-200 p-8 sm:p-10">
              <h3 className="text-2xl sm:text-3xl font-extralight mb-6 text-zinc-900">{t.visit.ctaTitle}</h3>
              <p className="text-zinc-600 mb-8 leading-relaxed font-light">
                {t.visit.ctaDesc}
              </p>
              <div className="space-y-4">
                <a
                  href="tel:+14383759392"
                  className="block w-full py-4 text-center bg-[#550015] hover:bg-[#6d0019] transition-all text-white tracking-widest text-sm uppercase font-light"
                >
                  {t.visit.callBtn}
                </a>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=473+R.+Saint-François-Xavier,+Montreal,+QC+H2Y+2T1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 text-center border border-[#550015] text-[#550015] hover:bg-[#550015] hover:text-white transition-all tracking-widest text-sm uppercase font-light"
                >
                  {t.visit.directionsBtn}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight mb-4 text-zinc-900">
              {t.reviews.title}
            </h2>
            <p className="text-zinc-600 font-light">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                name: "Kaylah",
                text: "Such an incredible dining experience! Motto truly lives up to the hype. The space is beautiful, with an atmosphere that feels both comfortable and effortlessly elegant. Every member of the staff is attentive and genuinely welcoming.\n\nThe chefs are extraordinary, each dish shows an impressive level of care and craftsmanship. The tuna is exceptional, and everything tastes incredibly fresh.\n\nThe cocktails are also phenomenal and pair perfectly with the menu.\n\nI highly recommend Motto for a date night or any occasion when you want a truly memorable evening. An easy 10/10!"
              },
              {
                name: "Jon",
                text: "Finally Japanese handroll experience available in Montreal. Very beautiful place, nice simple menu centered around fish. So if you're into cream cheese and mayo and whatever other non authentic stuff in your sushi this is not the place for you. Service is a bit too much, too much of the « is everything is ok? » from each member of the staff which starts to be annoying when you're deep into dinner and having a conversation. Otherwise I will come back. I recommend ONLY IF YOU'RE INTO RAW JAPANESE STYLE FISH otherwise this place is not for you. Also no reservation only walk-in."
              },
              {
                name: "Michael",
                text: "Outstanding omakase experience. The quality of the fish is pristine and the chefs truly know their craft. Every roll is prepared with precision and passion. A must-visit for anyone who appreciates authentic Japanese cuisine. Worth every penny and the wait!"
              },
              {
                name: "Sophie",
                text: "Absolutely magical. The intimate setting, the dedication to quality, and the artistry behind each handroll make this place special. It's not just a meal, it's an experience. Highly recommend for celebrations or simply a memorable night out."
              },
              {
                name: "David",
                text: "Best handrolls I've ever had. Fresh, delicious, and crafted with incredible attention to detail. The team is passionate about what they do and it shows in every aspect. A true gem in Montreal!"
              }
            ].map((review, index) => (
              <div key={index} className="bg-neutral-50 border border-zinc-200 rounded-lg p-6 sm:p-8 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#550015] rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {review.name[0]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-light text-zinc-900">{review.name}</h3>
                    <div className="flex gap-0.5 my-2">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-zinc-600 text-sm leading-relaxed font-light whitespace-pre-line">
                      {review.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://www.google.com/search?sca_esv=ddb7776553fb21fe&sxsrf=ANbL-n6yvzt6Ae2Lnjc-IP0zicpX6VpaCA:1770366282868&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOQV41W2mzk3Oo0v1Ix9OzjJcbJNINzrZeLKflaMIzo6wfeL7JK5u-o5smG5o29Gkzxliq8HsSpBFDgspaz0633dwtVVbZX50UgAiNxxE1lSHXJQRYQ%3D%3D&q=Motto+Handroll+Bar+Reviews&sa=X&ved=2ahUKEwiLrKaruMSSAxV8F1kFHSraIY0Q0bkNegQIKBAH&biw=1470&bih=785&dpr=2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 border border-[#550015] text-[#550015] hover:bg-[#550015] hover:text-white transition-all tracking-widest text-sm font-light uppercase"
            >
              {t.reviews.readMore}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 bg-white border-t border-zinc-200">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <img
              src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYbEU9zLFiLDFyHB3fazbuXxTMsSe6d7UgPK8V"
              alt="MŌTTŌ"
              className="h-32 sm:h-40 w-auto object-contain"
            />
          </div>
          <p className="text-zinc-600 text-sm mb-2 font-light tracking-wide">{t.footer.subtitle}</p>
          <p className="text-zinc-500 text-xs font-light">{t.footer.copyright}</p>
        </div>
      </footer>
      </>
      )}
    </div>
  );
}

export default App;
