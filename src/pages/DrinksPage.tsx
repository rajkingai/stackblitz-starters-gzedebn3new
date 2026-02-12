interface Drink {
  name: string;
  price: number;
  description?: string;
  size?: string;
}

type Language = 'en' | 'fr';

interface DrinksPageProps {
  language?: Language;
}

const translations = {
  en: {
    title: 'Drinks',
    signatureCocktails: 'Signature Cocktails',
    classicCocktails: 'Classic Cocktails',
    beer: 'Beer',
    mocktails: 'Mocktails',
    nonAlcoholic: 'Non Alcoholic'
  },
  fr: {
    title: 'Boissons',
    signatureCocktails: 'Cocktails Signature',
    classicCocktails: 'Cocktails Classiques',
    beer: 'Bière',
    mocktails: 'Cocktails Sans Alcool',
    nonAlcoholic: 'Sans Alcool'
  }
};

const signatureCocktails: Drink[] = [
  { name: 'Bonzai', price: 19, description: 'tequila, chartreuse, edamame puree, calpico, egg white' },
  { name: 'Chidori', price: 19, description: 'tequila, cointreau, blue spirulina, coconut, honey' },
  { name: 'Momotto', price: 21, description: 'vodka, momo peach, red bull, white' },
  { name: 'Kuma', price: 18, description: 'vodka, umeshu, fruit de la passion, shiso' }
];

const classicCocktails: Drink[] = [
  { name: 'Dirty Martini', price: 19, description: 'vodka, dry vermouth, green olives' },
  { name: 'Espresso Martini', price: 19, description: 'vodka, kahlua, espresso' },
  { name: 'Margarita', price: 19, description: 'tequila, cointreau, agave, lime' },
  { name: 'Amaretto Sour', price: 17, description: 'disaronno, lime, egg white, bitter' },
  { name: 'Tokyo Mule', price: 18, description: 'vodka, sake, yuzu, ginger beer' },
  { name: 'Highball', price: 21, description: 'Japanese whisky, soda, bitter pamplemousse' }
];

const beers: Drink[] = [
  { name: 'Asahi Super Dry', price: 9, size: 'glass' },
  { name: 'Asahi Super Dry', price: 11, size: 'pint' },
  { name: 'Asahi Super Dry 500ml', price: 10, size: 'can' },
  { name: 'Asahi Super Dry 0% 355ml', price: 8 },
  { name: 'Hitachino Dai Dai Ale 330ml', price: 15 },
  { name: 'Hitachino Red Ale 330ml', price: 15 },
  { name: 'Hitachino White Ale 330ml', price: 15 }
];

const nonAlcoholic: Drink[] = [
  { name: 'Coke, Coke Diet', price: 4 },
  { name: 'Calpico Soda', price: 7 },
  { name: 'Ramune Soda', price: 7 },
  { name: 'Red Bull', price: 8 },
  { name: 'Ginger Beer', price: 7 },
  { name: 'Sparkling Water', price: 5 },
  { name: 'Filtered Water', price: 5 }
];

const mocktails: Drink[] = [
  { name: 'Tsukuyomi', price: 14, description: 'Noroi Italian Spirit, lychee, jasmine, lime' },
  { name: 'Senzu', price: 15, description: 'Matcha, edamame purée, Calpico melon-honey, yuzu, egg white' },
  { name: 'Ryoga', price: 14, description: 'Noroi Caribbean Spirit, mango, oolong tea, cinnamon, lime' },
  { name: 'Sailor Venus', price: 14, description: 'HP Juniper, guava, aloe, ramune, lime' }
];

const DrinksPage = ({ language = 'en' }: DrinksPageProps) => {
  const t = translations[language];

  return (
    <div className="min-h-screen bg-neutral-50 pt-32 pb-16 px-4 sm:px-6 relative">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <img
          src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYVdRMu0LStC1PIsM6fdoFyYQ0DRWa7kezGw5r"
          alt=""
          className="w-screen h-screen object-cover opacity-[0.30]"
          style={{ objectPosition: '50% 35%' }}
        />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight mb-6 text-zinc-900">
            {t.title}
          </h2>
        </div>

        <div className="mb-20 sm:mb-24">
          <h4 className="text-xl sm:text-2xl font-light mb-6 text-zinc-900">{t.signatureCocktails}</h4>
          <div className="grid sm:grid-cols-2 gap-6">
            {signatureCocktails.map((drink) => (
              <div key={drink.name} className="border-b border-zinc-200 pb-4">
                <div className="flex justify-between items-start mb-2">
                  <h5 className="text-zinc-900 font-light tracking-wide">{drink.name}</h5>
                  <span className="text-[#550015] font-light">${drink.price}</span>
                </div>
                {drink.description && (
                  <p className="text-zinc-600 text-sm font-light leading-relaxed">{drink.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20 sm:mb-24">
          <h4 className="text-xl sm:text-2xl font-light mb-6 text-zinc-900">{t.classicCocktails}</h4>
          <div className="grid sm:grid-cols-2 gap-6">
            {classicCocktails.map((drink) => (
              <div key={drink.name} className="border-b border-zinc-200 pb-4">
                <div className="flex justify-between items-start mb-2">
                  <h5 className="text-zinc-900 font-light tracking-wide">{drink.name}</h5>
                  <span className="text-[#550015] font-light">${drink.price}</span>
                </div>
                {drink.description && (
                  <p className="text-zinc-600 text-sm font-light leading-relaxed">{drink.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20 sm:mb-24">
          <h4 className="text-xl sm:text-2xl font-light mb-6 text-zinc-900">{t.beer}</h4>
          <div className="grid sm:grid-cols-2 gap-4">
            {beers.map((drink, index) => (
              <div key={`${drink.name}-${index}`} className="flex justify-between items-center border-b border-zinc-200 pb-3">
                <span className="text-zinc-900 font-light">
                  {drink.name} {drink.size && <span className="text-zinc-500 text-sm">({drink.size})</span>}
                </span>
                <span className="text-[#550015] font-light">${drink.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20 sm:mb-24">
          <h4 className="text-xl sm:text-2xl font-light mb-6 text-zinc-900">{t.mocktails}</h4>
          <div className="grid sm:grid-cols-2 gap-6">
            {mocktails.map((drink) => (
              <div key={drink.name} className="border-b border-zinc-200 pb-4">
                <div className="flex justify-between items-start mb-2">
                  <h5 className="text-zinc-900 font-light tracking-wide">{drink.name}</h5>
                  <span className="text-[#550015] font-light">${drink.price}</span>
                </div>
                {drink.description && (
                  <p className="text-zinc-600 text-sm font-light leading-relaxed">{drink.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xl sm:text-2xl font-light mb-6 text-zinc-900">{t.nonAlcoholic}</h4>
          <div className="grid sm:grid-cols-3 gap-4">
            {nonAlcoholic.map((drink) => (
              <div key={drink.name} className="flex justify-between items-center border-b border-zinc-200 pb-3">
                <span className="text-zinc-900 font-light">{drink.name}</span>
                <span className="text-[#550015] font-light">${drink.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrinksPage;
