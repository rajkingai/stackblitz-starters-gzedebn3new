import React, { useState } from 'react';
import ImageLightbox from '../components/ImageLightbox';
import HoverImagePreview from '../components/HoverImagePreview';

interface Handroll {
  nameEn: string;
  nameFr: string;
  price?: number;
  descriptionEn?: string;
  descriptionFr?: string;
  imageUrl?: string;
}

interface Set {
  titleEn: string;
  titleFr: string;
  itemsEn: string;
  itemsFr: string;
  price: number;
}

interface Nigiri {
  nameEn: string;
  nameFr: string;
  price: number | string;
  imageUrl?: string;
}

interface Dessert {
  nameEn: string;
  nameFr: string;
  price: number;
  descriptionEn?: string;
  descriptionFr?: string;
}

interface Crudo {
  nameEn: string;
  nameFr: string;
  price: number;
  descriptionEn: string;
  descriptionFr: string;
  imageUrl?: string;
}

interface SaladSoupItem {
  nameEn: string;
  nameFr: string;
  descriptionEn?: string;
  descriptionFr?: string;
  price?: number;
}


type Language = 'en' | 'fr';

interface MenuPageProps {
  language?: Language;
}

const translations = {
  en: {
    title: 'Menu',
    seatingNotice1: 'To accommodate all guests during peak hours, bar seating is limited to 75 minutes.',
    seatingNotice2: 'We appreciate your kindness and consideration for others.',
    saladsAndSoup: 'Salads & Sides',
    crudo: 'Crudos',
    sets: 'Sets',
    handrolls: 'Handrolls',
    nigiri: 'Nigiri',
    nigiriNotice: 'All nigiri are served as two pieces',
    sweets: 'Sweets',
    allergenNotice: 'Allergen cross-contact may occur despite careful preparation.',
    salmon: 'Salmon',
    tuna: 'Tuna',
    albacore: 'Albacore',
    hamachi: 'Hamachi',
    salmonTataki: 'Salmon Tataki'
  },
  fr: {
    title: 'Menu',
    seatingNotice1: 'Pour accueillir tous les invités pendant les heures de pointe, les places au bar sont limitées à 75 minutes.',
    seatingNotice2: 'Nous apprécions votre gentillesse et votre considération envers les autres.',
    saladsAndSoup: 'Salades & Accompagnements',
    crudo: 'Crudos',
    sets: 'Ensembles',
    handrolls: 'Temaki',
    nigiri: 'Nigiri',
    nigiriNotice: 'Tous les nigiris sont servis en deux pièces',
    sweets: 'Desserts',
    allergenNotice: 'Un contact croisé avec des allergènes peut se produire malgré une préparation minutieuse.',
    salmon: 'Saumon',
    tuna: 'Thon',
    albacore: 'Albacore',
    hamachi: 'Hamachi',
    salmonTataki: 'Tataki de Saumon'
  }
};

const saladsAndSoups: SaladSoupItem[] = [
  { nameEn: 'Miso Soup', nameFr: 'Soupe Miso', price: 6 },
  { nameEn: 'Asian Slaw', nameFr: 'Salade Asiatique', descriptionEn: 'green papaya, mint, jalapeño, bell pepper, mango, thai sauce', descriptionFr: 'papaye verte, menthe, jalapeño, poivron, mangue, sauce thaïe', price: 12 },
  { nameEn: 'Green Beans', nameFr: 'Haricots Verts', descriptionEn: 'with cashew miso tahini, ponzu', descriptionFr: 'avec tahini miso de cajou, ponzu' },
  { nameEn: 'Daily Special', nameFr: 'Spécial du Jour', price: 'M.P' as any },
  { nameEn: 'Ponzu Chilli Garlic', nameFr: 'Ponzu Chilli Garlic', descriptionEn: 'citrus, chilli flakes, and garlic', descriptionFr: 'agrumes, chilli flakes et garlic', price: 3 },
  { nameEn: 'Ponzu Truffle Ko-shu', nameFr: 'Ponzu Truffle Ko-shu', descriptionEn: 'citrus, truffle, and spicy yuzu', descriptionFr: 'agrumes, truffe et yuzu épicé', price: 3 },
  { nameEn: 'Spicy Mayo', nameFr: 'Mayo Épicée', price: 3 }
];

const crudos: Crudo[] = [
  { nameEn: 'Albacore', nameFr: 'Albacore', price: 15, descriptionEn: 'yuzu jalapeño dressing, cashew relish, ginger scallion, cilantro oil', descriptionFr: 'vinaigrette yuzu jalapeño, relish de cajou, gingembre échalote, huile de coriandre', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYJobqJwmeOwb6EGdXfNB8vkVQKuZM3Lzp0U71' },
  { nameEn: 'Salmon Tataki', nameFr: 'Tataki de Saumon', price: 15, descriptionEn: 'ponzu truffle sauce, bubu arare, chili garlic, green onion', descriptionFr: 'sauce ponzu truffe, bubu arare, ail piment, oignon vert', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYyBHTzz7R0SmFTDnIOi3L7p5oUx6jv4ZGPhaK' },
  { nameEn: 'Hamachi', nameFr: 'Hamachi', price: 15, descriptionEn: 'yuzu soy, cilantro oil, jalapeños, micro cilantro', descriptionFr: 'soja yuzu, huile de coriandre, jalapeños, micro coriandre', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYsZHiHZCXiwBRPINxSk75UGodZnHvCyz2KFbq' },
  { nameEn: 'Bluefin Tuna', nameFr: 'Thon Rouge', price: 20, descriptionEn: 'ponzu sauce, sesame seed, wasabi relish, green onion', descriptionFr: 'sauce ponzu, graines de sésame, relish wasabi, oignon vert', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYpHf0czGszgZOjTAYhnQ5idl7mfokvR3DeHu9' }
];

const handrolls: Handroll[] = [
  { nameEn: 'Shiitake', nameFr: 'Shiitake', price: 8, descriptionEn: 'crispy potato, sesame–soy glaze', descriptionFr: 'pomme de terre croustillante, glaçage sésame-soja' },
  { nameEn: 'Crab', nameFr: 'Crabe', price: 11, descriptionEn: 'butter, crab, spicy mayo, sesame', descriptionFr: 'beurre, crabe, mayo épicée, sésame', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYMsPvqcBjqwFY9xr4eZ71XbUi5HSfBGCOkdcn' },
  { nameEn: 'Hamachi', nameFr: 'Hamachi', price: 11, descriptionEn: 'yuzu aioli, wasabi tobiko', descriptionFr: 'aïoli yuzu, tobiko wasabi', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYqRwZjWYyuvPh6z8fH7dSTt0U54QwegLmAFqD' },
  { nameEn: 'Salmon', nameFr: 'Saumon', price: 11, descriptionEn: 'bubu arare, wasabi mayo, ponzu jelly, green onions', descriptionFr: 'bubu arare, mayo wasabi, gelée ponzu, oignons verts', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYYbWwaKr3m6ECQZIb2n1OD50HjvLa849kNRsB' },
  { nameEn: 'Bluefin Tuna', nameFr: 'Thon Rouge', price: 12, descriptionEn: 'chili garlic and spicy mayo', descriptionFr: 'ail piment et mayo épicée' },
  { nameEn: 'Toro', nameFr: 'Toro', price: 15, descriptionEn: 'green onions', descriptionFr: 'oignons verts', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYAjniyCxThcVbjf3RuDqYoPr14FJUwGypSkl6' },
  { nameEn: 'Albacore', nameFr: 'Albacore', price: 10, descriptionEn: 'ponzu, ginger-scallion relish', descriptionFr: 'ponzu, relish gingembre-échalote', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYRLliW01JvOY6hd8kyXI4S7Mlp5mL9jnbUgt1' },
  { nameEn: 'Shrimp', nameFr: 'Crevette', price: 11, descriptionEn: 'spicy mayo, tempura flakes', descriptionFr: 'mayo épicée, flocons tempura', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYxTXZzsn0Wh327fAljxcqpBrQ8uHTINyvk9VR' },
  { nameEn: 'Tamago', nameFr: 'Tamago', price: 8, descriptionEn: 'Japanese sweet omelet', descriptionFr: 'omelette sucrée japonaise', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYu0nq5A8q7XcDT0Yhel2U84kmVStZzBCx6EwI' },
  { nameEn: 'Avocado', nameFr: 'Avocat', price: 9, descriptionEn: 'tempura bits, yuzu avocado mash', descriptionFr: 'tempura, purée d\'avocat yuzu' },
  { nameEn: 'Cucumber', nameFr: 'Concombre', price: 6 },
  { nameEn: 'Sea Bream', nameFr: 'Dorade', price: 11, descriptionEn: 'ponzu sauce, shiso', descriptionFr: 'sauce ponzu, shiso' },
  { nameEn: 'Hokkaido Scallop', nameFr: 'Pétoncle (Hokkaido)', price: 14, descriptionEn: 'yuzu aioli, yuzu tobiko', descriptionFr: 'aïoli yuzu, tobiko yuzu', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYB7p3C6lP7pFKHjhslviMAmfPDRe0WaT4SJz5' },
  { nameEn: 'Lobster', nameFr: 'Homard', price: 15, descriptionEn: 'lobster salad, yuzu aioli, apple-chili relish', descriptionFr: 'salade de homard, aïoli yuzu, relish pomme-piment', imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYAaGWXThcVbjf3RuDqYoPr14FJUwGypSkl6HE' }
];

const nigiri: Nigiri[] = [
  { nameEn: 'Toro', nameFr: 'Toro', price: 20 },
  { nameEn: 'Wagyu (Hokkaido)', nameFr: 'Wagyu (Hokkaido)', price: 35 },
  { nameEn: 'Scallop (Hokkaido)', nameFr: 'Pétoncle (Hokkaido)', price: 18, imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYm2gJyVtJsecDWE6kpmlT27itOUVobzMavPQK' },
  { nameEn: 'Daily Special', nameFr: 'Spécial du Jour', price: 'M.P' },
  { nameEn: 'Salmon', nameFr: 'Saumon', price: 14, imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYgscPgVJEVRjWPofIszclHgtG0qinbeN9XZ38' },
  { nameEn: 'Hamachi', nameFr: 'Hamachi', price: 15, imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYSxcWnCV9MxHqQ1PnJC6wjEcXa52WiktIZVSN' },
  { nameEn: 'Tuna', nameFr: 'Thon', price: 15, imageUrl: 'https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYveDdaaotOrbdHpGPk6xfIaiz7D5swQolARgK' },
  { nameEn: 'Sea Bream', nameFr: 'Dorade', price: 14 }
];

const sweets: Dessert[] = [
  { nameEn: 'Japanese Cheesecake', nameFr: 'Gâteau au fromage japonais', price: 8 },
  { nameEn: 'Mochi Ice Cream', nameFr: 'Crème Glacée Mochi', price: 8, descriptionEn: '2 units', descriptionFr: '2 unités' }
];

const sets: Set[] = [
  { titleEn: '3 Temaki', titleFr: '3 Temaki', itemsEn: 'Salmon / Yellowfin Tuna / Baked Crab', itemsFr: 'Saumon / Thon jaune (albacore) / Crabe cuit au four', price: 30 },
  { titleEn: '4 Temaki', titleFr: '4 Temaki', itemsEn: 'Salmon / Yellowfin Tuna / Spicy Shrimp / Hamachi', itemsFr: 'Saumon / Thon jaune (albacore) / Crevette Épicée / Hamachi', price: 40 },
  { titleEn: '5 Temaki', titleFr: '5 Temaki', itemsEn: 'Neguitoro / Hamachi / Salmon / Baked Crab / Hokkaido Scallop', itemsFr: 'Neguitoro / Hamachi / Saumon / Crabe cuit au four / Pétoncle de Hokkaido', price: 50 },
  { titleEn: 'Don Malka', titleFr: 'Don Malka', itemsEn: 'Toro / Bluefin tuna / Uni / Caviar', itemsFr: 'Toro / Thon rouge / Uni / Caviar', price: 60 }
];

const MenuPage = ({ language = 'en' }: MenuPageProps) => {
  const t = translations[language];
  const [selectedCrudoIndex, setSelectedCrudoIndex] = useState<number | null>(null);
  const [selectedNigiriIndex, setSelectedNigiriIndex] = useState<number | null>(null);
  const [selectedHandrollIndex, setSelectedHandrollIndex] = useState<number | null>(null);

  const crudosWithImages = crudos.filter(c => c.imageUrl).map(c => ({
    name: language === 'en' ? c.nameEn : c.nameFr,
    imageUrl: c.imageUrl!,
  }));

  const nigiriWithImages = nigiri.filter(n => n.imageUrl).map(n => ({
    name: language === 'en' ? n.nameEn : n.nameFr,
    imageUrl: n.imageUrl!,
  }));

  const handrollsWithImages = handrolls.filter(h => h.imageUrl).map(h => ({
    name: language === 'en' ? h.nameEn : h.nameFr,
    imageUrl: h.imageUrl!,
  }));

  return (
    <div className="min-h-screen bg-neutral-50 pt-32 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight mb-6 text-zinc-900">
            {t.title}
          </h2>
        </div>

        <img
          src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYLtc0IHTjJ4hguUcWYrmSTfd9NOwX0R5viayG"
          alt="Menu Banner"
          className="w-screen max-w-none -mx-[calc(50vw-50%)] mb-12 h-48 sm:h-64 md:h-80 object-cover object-center"
        />

        <div className="mb-12 bg-white border border-zinc-200 px-6 py-4 max-w-4xl mx-auto">
          <p className="text-zinc-700 text-sm leading-relaxed text-center">
            <span className="font-medium">{t.seatingNotice1}</span>
            <br />
            <span className="font-medium">{t.seatingNotice2}</span>
          </p>
        </div>

        <div className="mb-20 sm:mb-24">
          <h3 className="text-2xl sm:text-3xl font-extralight mb-10 pb-4 border-b border-zinc-300 text-[#550015]">
            {t.saladsAndSoup}
          </h3>
          <div className="space-y-6 sm:space-y-8">
            {saladsAndSoups.map((item) => (
              <div key={item.nameEn} className="border-b border-zinc-200 pb-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg sm:text-xl font-light text-zinc-900 tracking-wide">
                    {language === 'en' ? item.nameEn : item.nameFr}
                  </h4>
                  {item.price && (
                    <span className="text-[#550015] font-light text-lg">
                      {typeof item.price === 'number' ? `$${item.price}` : item.price}
                    </span>
                  )}
                </div>
                {((language === 'en' && item.descriptionEn) || (language === 'fr' && item.descriptionFr)) && (
                  <p className="text-zinc-600 text-sm font-light leading-relaxed">
                    {language === 'en' ? item.descriptionEn : item.descriptionFr}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20 sm:mb-24">
          <img
            src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYT36hlrLd2rOenjAqxuFy48QEYTfbStz37PLW"
            alt="Crudo"
            className="w-screen max-w-none -mx-[calc(50vw-50%)] mb-12 h-48 sm:h-64 object-cover object-center"
          />
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8 mb-10 pb-4 border-b border-zinc-300">
            <h3 className="text-2xl sm:text-3xl font-extralight text-[#550015] order-2">
              {t.crudo}
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
            {crudos.map((item, idx) => (
              <div key={item.nameEn} className="group relative flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <button
                    onClick={() => {
                      if (item.imageUrl) {
                        const imageIndex = crudosWithImages.findIndex(
                          c => c.imageUrl === item.imageUrl
                        );
                        setSelectedCrudoIndex(imageIndex);
                      }
                    }}
                    className="cursor-pointer"
                  >
                    {item.imageUrl ? (
                      <HoverImagePreview
                        imageUrl={item.imageUrl}
                        itemName={language === 'en' ? item.nameEn : item.nameFr}
                      >
                        <h4 className="text-lg sm:text-xl font-light text-zinc-900">
                          {language === 'en' ? item.nameEn : item.nameFr}
                        </h4>
                      </HoverImagePreview>
                    ) : (
                      <h4 className="text-lg sm:text-xl font-light text-zinc-900">
                        {language === 'en' ? item.nameEn : item.nameFr}
                      </h4>
                    )}
                  </button>
                  <span className="text-[#550015] font-light text-lg">${item.price}</span>
                </div>
                <p className="text-zinc-600 text-sm mb-4 font-light leading-relaxed min-h-[2.5rem]">
                  {language === 'en' ? item.descriptionEn : item.descriptionFr}
                </p>
              </div>
            ))}
          </div>

          {selectedCrudoIndex !== null && (
            <ImageLightbox
              items={crudosWithImages}
              currentIndex={selectedCrudoIndex}
              onClose={() => setSelectedCrudoIndex(null)}
              onNavigate={setSelectedCrudoIndex}
            />
          )}
        </div>

        <div className="mb-20 sm:mb-24">
          <h3 className="text-2xl sm:text-3xl font-extralight mb-10 pb-4 border-b border-zinc-300 text-[#550015]">
            {t.sets}
          </h3>
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
            {sets.map((set) => (
              <div key={set.titleEn} className="border-b border-zinc-200 pb-6">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-lg sm:text-xl font-light text-zinc-900 uppercase tracking-wide">
                    {language === 'en' ? set.titleEn : set.titleFr}
                  </h4>
                  <span className="text-[#550015] font-light text-lg">${set.price}</span>
                </div>
                <p className="text-zinc-600 text-sm font-light leading-relaxed">
                  {language === 'en' ? set.itemsEn : set.itemsFr}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20 sm:mb-24">
          <img
            src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYwuniFHqGBa1WzYjAJgbMCnKfVic946exP2Id"
            alt="Handrolls"
            className="w-screen max-w-none -mx-[calc(50vw-50%)] mb-12 h-48 sm:h-64 object-cover object-center"
          />
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8 mb-10 pb-4 border-b border-zinc-300">
            <h3 className="text-2xl sm:text-3xl font-extralight text-[#550015] order-2">
              {t.handrolls}
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8">
            {handrolls.map((item) => (
              <div key={item.nameEn} className="text-center group relative">
                <div className="flex flex-col py-4 border-b border-zinc-200 hover:border-[#550015] transition-colors">
                  {item.imageUrl ? (
                    <button
                      onClick={() => {
                        const imageIndex = handrollsWithImages.findIndex(
                          h => h.imageUrl === item.imageUrl
                        );
                        setSelectedHandrollIndex(imageIndex);
                      }}
                      className="cursor-pointer"
                    >
                      <HoverImagePreview
                        imageUrl={item.imageUrl}
                        itemName={language === 'en' ? item.nameEn : item.nameFr}
                      >
                        <p className="text-zinc-900 font-light tracking-wide mb-2">
                          {language === 'en' ? item.nameEn : item.nameFr}
                        </p>
                      </HoverImagePreview>
                    </button>
                  ) : (
                    <p className="text-zinc-900 font-light tracking-wide mb-2">
                      {language === 'en' ? item.nameEn : item.nameFr}
                    </p>
                  )}
                  <div className="min-h-[2.5rem]">
                    {((language === 'en' && item.descriptionEn) || (language === 'fr' && item.descriptionFr)) && (
                      <p className="text-zinc-600 text-xs font-light leading-relaxed">
                        {language === 'en' ? item.descriptionEn : item.descriptionFr}
                      </p>
                    )}
                  </div>
                  {item.price && (
                    <p className="text-[#550015] font-light text-sm mt-2">${item.price}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {selectedHandrollIndex !== null && (
            <ImageLightbox
              items={handrollsWithImages}
              currentIndex={selectedHandrollIndex}
              onClose={() => setSelectedHandrollIndex(null)}
              onNavigate={setSelectedHandrollIndex}
            />
          )}
        </div>

        <div className="mb-20 sm:mb-24">
          <img
            src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYXsaiTeHvTo9rlw5H4QLm3tCxGd1eSsD0h7uq"
            alt="Nigiri"
            className="w-screen max-w-none -mx-[calc(50vw-50%)] mb-12 h-64 sm:h-80 md:h-96 object-cover object-center"
          />
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8 mb-10 pb-4 border-b border-zinc-300">
            <h3 className="text-2xl sm:text-3xl font-extralight text-[#550015] order-2">
              {t.nigiri}
            </h3>
          </div>
          <p className="text-zinc-600 text-sm font-light mb-8 italic text-center">{t.nigiriNotice}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
            {nigiri.map((item) => (
              <div key={item.nameEn} className="text-center group relative">
                <div className="py-4 border-b border-zinc-200 hover:border-[#550015] transition-colors">
                  {item.imageUrl ? (
                    <button
                      onClick={() => {
                        const imageIndex = nigiriWithImages.findIndex(
                          n => n.imageUrl === item.imageUrl
                        );
                        setSelectedNigiriIndex(imageIndex);
                      }}
                      className="cursor-pointer"
                    >
                      <HoverImagePreview
                        imageUrl={item.imageUrl}
                        itemName={language === 'en' ? item.nameEn : item.nameFr}
                      >
                        <p className="text-zinc-900 font-light tracking-wide mb-2">
                          {language === 'en' ? item.nameEn : item.nameFr}
                        </p>
                      </HoverImagePreview>
                    </button>
                  ) : (
                    <p className="text-zinc-900 font-light tracking-wide mb-2">
                      {language === 'en' ? item.nameEn : item.nameFr}
                    </p>
                  )}
                  <p className="text-[#550015] font-light text-sm">
                    {typeof item.price === 'number' ? `$${item.price}` : item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {selectedNigiriIndex !== null && (
            <ImageLightbox
              items={nigiriWithImages}
              currentIndex={selectedNigiriIndex}
              onClose={() => setSelectedNigiriIndex(null)}
              onNavigate={setSelectedNigiriIndex}
            />
          )}
        </div>

        <div className="mb-12">
          <img
            src="https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYE3rVo3pSfanVyicP5NL2sG0Kgd9oRC8bYWkD"
            alt="Sweets"
            className="w-screen max-w-none -mx-[calc(50vw-50%)] mb-12 h-48 sm:h-64 object-cover object-center"
          />
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8 mb-10 pb-4 border-b border-zinc-300">
            <h3 className="text-2xl sm:text-3xl font-extralight text-[#550015] order-2">
              {t.sweets}
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {sweets.map((item) => (
              <div key={item.nameEn} className="border-b border-zinc-200 pb-4">
                <div className="flex justify-between items-start mb-2">
                  <h5 className="text-zinc-900 font-light tracking-wide">
                    {language === 'en' ? item.nameEn : item.nameFr}
                  </h5>
                  <span className="text-[#550015] font-light">${item.price}</span>
                </div>
                {((language === 'en' && item.descriptionEn) || (language === 'fr' && item.descriptionFr)) && (
                  <p className="text-zinc-600 text-sm font-light leading-relaxed">
                    {language === 'en' ? item.descriptionEn : item.descriptionFr}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-300">
          <p className="text-zinc-600 text-sm font-light text-center italic">
            {t.allergenNotice}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
