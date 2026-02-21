import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

// Category images
const categoryImages = {
  zamuri: 'https://images.pexels.com/photos/35687388/pexels-photo-35687388.jpeg',
  mancari: 'https://images.pexels.com/photos/12931072/pexels-photo-12931072.jpeg',
  salate: 'https://images.unsplash.com/photo-1610903122389-3674aafb17a5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGdhcmRlbiUyMHNhbGFkJTIwdmVnZXRhYmxlc3xlbnwwfHx8fDE3NzE2MzE0MDB8MA&ixlib=rb-4.1.0&q=85',
  paste: 'https://images.pexels.com/photos/4699965/pexels-photo-4699965.jpeg',
  grill: 'https://images.pexels.com/photos/8477345/pexels-photo-8477345.jpeg',
  garnituri: 'https://images.unsplash.com/photo-1714383611474-e50c6725ce93?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxzaWRlJTIwZGlzaGVzJTIwdmVnZXRhYmxlcyUyMHBvdGF0b2VzfGVufDB8fHx8MTc3MTYzMTUyMnww&ixlib=rb-4.1.0&q=85',
  selate: 'https://images.pexels.com/photos/2894651/pexels-photo-2894651.jpeg',
  zofturi: 'https://images.pexels.com/photos/6004722/pexels-photo-6004722.jpeg',
  dichiseli: 'https://images.pexels.com/photos/3889842/pexels-photo-3889842.jpeg',
};

// Food item images mapped by category
const foodImages = {
  zamuri: [
    'https://images.pexels.com/photos/35687388/pexels-photo-35687388.jpeg',
    'https://images.pexels.com/photos/2365944/pexels-photo-2365944.jpeg',
    'https://images.pexels.com/photos/20718417/pexels-photo-20718417.jpeg',
  ],
  mancari: [
    'https://images.pexels.com/photos/12931072/pexels-photo-12931072.jpeg',
    'https://images.pexels.com/photos/19526778/pexels-photo-19526778.jpeg',
    'https://images.pexels.com/photos/10661295/pexels-photo-10661295.jpeg',
  ],
  salate: [
    'https://images.pexels.com/photos/2894651/pexels-photo-2894651.jpeg',
    'https://images.pexels.com/photos/5620667/pexels-photo-5620667.jpeg',
    'https://images.unsplash.com/photo-1610903122389-3674aafb17a5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGdhcmRlbiUyMHNhbGFkJTIwdmVnZXRhYmxlc3xlbnwwfHx8fDE3NzE2MzE0MDB8MA&ixlib=rb-4.1.0&q=85',
  ],
  paste: [
    'https://images.pexels.com/photos/4699965/pexels-photo-4699965.jpeg',
    'https://images.unsplash.com/photo-1767065584295-e5879ad624c2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwyfHxwYXN0YSUyMGhvbWVtYWRlJTIwdHJhZGl0aW9uYWwlMjBpdGFsaWFufGVufDB8fHx8MTc3MTYzMTUxOXww&ixlib=rb-4.1.0&q=85',
    'https://images.pexels.com/photos/31742767/pexels-photo-31742767.jpeg',
  ],
  grill: [
    'https://images.pexels.com/photos/8477345/pexels-photo-8477345.jpeg',
    'https://images.pexels.com/photos/9385887/pexels-photo-9385887.jpeg',
    'https://images.unsplash.com/photo-1771285119408-04cca3b35036?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwbWVhdCUyMHBsYXR0ZXIlMjB0cmFkaXRpb25hbHxlbnwwfHx8fDE3NzE2MzE0MDJ8MA&ixlib=rb-4.1.0&q=85',
  ],
  garnituri: [
    'https://images.unsplash.com/photo-1714383611474-e50c6725ce93?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxzaWRlJTIwZGlzaGVzJTIwdmVnZXRhYmxlcyUyMHBvdGF0b2VzfGVufDB8fHx8MTc3MTYzMTUyMnww&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1593895648796-9139c6bee45c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxzaWRlJTIwZGlzaGVzJTIwdmVnZXRhYmxlcyUyMHBvdGF0b2VzfGVufDB8fHx8MTc3MTYzMTUyMnww&ixlib=rb-4.1.0&q=85',
    'https://images.pexels.com/photos/6128855/pexels-photo-6128855.jpeg',
  ],
  selate: [
    'https://images.pexels.com/photos/2894651/pexels-photo-2894651.jpeg',
    'https://images.pexels.com/photos/8992844/pexels-photo-8992844.jpeg',
  ],
  zofturi: [
    'https://images.pexels.com/photos/6004722/pexels-photo-6004722.jpeg',
    'https://images.pexels.com/photos/27845438/pexels-photo-27845438.jpeg',
  ],
  dichiseli: [
    'https://images.pexels.com/photos/3889842/pexels-photo-3889842.jpeg',
    'https://images.pexels.com/photos/35148482/pexels-photo-35148482.jpeg',
    'https://images.pexels.com/photos/31010004/pexels-photo-31010004.jpeg',
  ],
};

// Menu data
const menuData = {
  zamuri: {
    name: 'Zămuri',
    items: [
      { name: 'ZAMA DE SELATĂ VERDE CU ZAR ȘI OU HIERT', description: 'salată verde, afumătură, condimente, verdeturi, ou, smântână, zar', weight: '400 gr', price: '25 lei' },
      { name: 'ZAMA AITA DE CIUCIULETI ȘI HIRIBE', description: 'ciuperci de pădure, zarzavat, smântână, ou', weight: '400 gr', price: '26 lei' },
      { name: 'ZAMA SLOVACĂ DE VITEL CU MAGHIRAN', description: 'carne de vițel, zarzavat, suc de roșii, maghiran', weight: '400 gr', price: '26 lei' },
      { name: 'ZAMA DE PASULĂ CU CIONT', description: 'fasole boabe, afumătură, legume, suc de roșii, pătrunjel verde', weight: '400 gr', price: '26 lei' },
      { name: 'ZAMA DE PICIOCI CU TÂRCAN', description: 'cartofi, legume, afumătură, tarhon', weight: '400 gr', price: '25 lei' },
      { name: 'ZAMA DE CURECHI - LUSCOS', description: 'varză, legume, afumătură, cimbru, mărar', weight: '400 gr', price: '25 lei' },
      { name: 'ZAMUCĂ CREMĂ DE VINETE', description: 'vinete, dovlecel, cartof, ceapă, smântână, usturoi', weight: '350 gr', price: '24 lei' },
      { name: 'ZAMUCĂ CREMĂ DE POPRICI COAPTE', description: 'ardei copți', weight: '350 gr', price: '24 lei' },
      { name: 'ZAMA DE LEGUME FEL ȘI FEL', description: 'legume, bulion, condimente, borș, leușțean', weight: '400 gr', price: '25 lei' },
      { name: 'ZAMA DE VĂCUȚĂ', description: 'vită, legume, bulion, condimente, borș, leușțean', weight: '400 gr', price: '26 lei' },
    ]
  },
  mancari: {
    name: 'Mâncări Gătite',
    items: [
      { name: 'VARZA CA LA CLUJ - RAKOTT KAPOSZTA', description: 'carne tocată, varză proaspătă și murată, orez, ceapă, ardei, roșii', weight: '400 gr', price: '40 lei' },
      { name: 'GULAȘ TRANSILVĂNEAN DE VIȚEL', description: 'carne de vițel, legume, cartofi', weight: '400 gr', price: '43 lei' },
      { name: 'PICIORG DE PORC CU PASULĂ SCĂZUTĂ', description: 'ciolan de porc, fasole boabe, pastă de roșii, ceapă', weight: '500 gr', price: '41 lei' },
      { name: 'TOPALĂ CU CIUPERCI DE PĂDURE', description: 'ciuperci de pădure, ceapă, pătrunjel verde, smântână', weight: '400 gr', price: '42 lei' },
      { name: 'MĂMĂLIGĂ ÎN PATURI CU BRÂNZĂ', description: 'mălai, brânză de burduf, brânză de capră, slăninuță, cârnați de casă', weight: '400 gr', price: '36 lei' },
      { name: 'BALMOȘ CU PACA', description: 'jintuială, slăninuță în straturi, cârnați de casă, sos alb', weight: '350 gr', price: '33 lei' },
      { name: 'SPANAC CU OCHIURI', description: 'spanac, ouă', weight: '400 gr', price: '32 lei' },
      { name: 'TOCĂNIȚĂ MUJDEIATĂ DE PUI', description: 'Pulpă de pui dezosată, usturoi, smântână', weight: '450 gr', price: '38 lei' },
      { name: 'PASULĂ ZOLITĂ CU PÂRGĂLAȘ', description: 'fasole, ceapă, feliuțe de cârnați, slăninuță', weight: '450 gr', price: '37 lei' },
      { name: 'FRIPTURĂ DE ZĂLAU CU PERE-N LABOȘ', description: 'cotlet cu os/ceafă, cartofi, ardei gras, ceapă, apio, sos de hrean cu sfeclă roșie', weight: '450 gr', price: '45 lei' },
      { name: 'COSTIȚĂ DE PORC CU SOS BARBEQUE', description: 'costițe de porc, sos barbeque, cartofi pai', weight: '500 gr', price: '51 lei' },
      { name: 'GUJOANE DIN PIEPT DE PUI', description: 'piept pui, ou, pesmet, cartofi, sos de usturoi', weight: '400 gr', price: '39 lei' },
      { name: 'PTICIOR DIE PUI FRIPT PA LESPEDIE', description: 'pulpă de pui semidezosată, salată, sos, ciupercuțe, cartofi', weight: '200 gr', price: '44 lei' },
      { name: 'PULPĂ DE RAȚĂ CU VARZĂ ROȘIE', description: 'pulpă de rață, varză roșie, cartofi', weight: '400 gr', price: '54 lei' },
      { name: 'COROAI FRIPT ÎN PREZLI', description: 'șnițel din cotlet de porc cu os, brânză de burduf, legume, cartofi, salată', weight: '450 gr', price: '52 lei' },
      { name: 'VITĂ ÎN PREZLI', description: 'șnițel de vită, salată, legume fripte', weight: '450 gr', price: '59 lei' },
      { name: 'COROAI CU CIONT FRIPT PA PLOAPTAN', description: 'cotlet de porc cu os, sos, legume, cartofi, salată', weight: '400 gr', price: '48 lei' },
      { name: 'PĂSTRĂV TĂVĂLIT ÎN MĂLAI', description: 'păstrăv proaspăt prăjit', weight: '100 gr', price: '18 lei' },
    ]
  },
  salate: {
    name: 'Salate',
    items: [
      { name: 'SALATĂ ARDELENEASCĂ CU CARTOFI', description: 'cartofi, ou fiert, castravete murat, ardei murat, ceapă roșie, brânză telemea, bacon, condimente', weight: '400 gr', price: '29 lei' },
      { name: 'SALATĂ NEALCOSĂ CU PUI', description: 'piept pui, ouă de prepeliță, salată verde, sos de iaurt, crutoane', weight: '400 gr', price: '31 lei' },
      { name: 'SALATĂ BRÂNZOASĂ CU SEMÂNȚURI', description: 'brânză de capră, semințe, ulei de dovleac, mix de salată, sos', weight: '400 gr', price: '32 lei' },
      { name: 'SALATĂ DE PASULĂ CU PORODICI', description: 'fasole boabe, roșii, apio, ceapă', weight: '400 gr', price: '28 lei' },
      { name: 'SALATĂ CU CARNE FRIPTĂ DE VITĂ', description: 'vită, salată, roșii, ceapă roșie, brânză, sos', weight: '400 gr', price: '35 lei' },
    ]
  },
  paste: {
    name: 'Paste',
    items: [
      { name: 'PASTE CU PUI, CIUPERCI ȘI SOS ALB', description: 'paste de casă, carne de pui, ciuperci, sos alb', weight: '400 gr', price: '32 lei' },
      { name: 'PASTE CU BRÂNZĂ, BACON ȘI SMÂNTÂNĂ', description: 'paste de casă, brânză, bacon, smântână', weight: '400 gr', price: '30 lei' },
      { name: 'PASTE CU SOS RAGU', description: 'paste de casă, sos roșu, carne tocată de vită și de porc, parmezan', weight: '400 gr', price: '33 lei' },
      { name: 'TOMAJI CU VARZĂ', description: 'paste de casă, varză', weight: '400 gr', price: '28 lei' },
    ]
  },
  grill: {
    name: 'Grill',
    items: [
      { name: 'PIEPT DE PUI', description: 'piept de pui la grătar', weight: '200 gr', price: '24 lei' },
      { name: 'CEAFĂ DE PORC', description: 'ceafă de porc la grătar', weight: '200 gr', price: '22 lei' },
      { name: 'CÂRNAȚI DE CASĂ', description: 'cârnați tradiționali la grătar', weight: '180 gr', price: '28 lei' },
      { name: 'PIEPT DE RAȚĂ', description: 'piept de rață la grătar', weight: '180 gr', price: '42 lei' },
      { name: 'COTLET DE BERBECUȚ', description: 'cotlet de miel la grătar', weight: '180 gr', price: '44 lei' },
      { name: 'PĂSTRĂV ÎNTREG', description: 'păstrăv întreg la grătar', weight: '100 gr', price: '15 lei' },
    ]
  },
  garnituri: {
    name: 'Garnituri',
    items: [
      { name: 'GOATE COAPTE-N LER', description: 'cartofi copți în coajă', weight: '200 gr', price: '9 lei' },
      { name: 'LEGUME FRIPTE', description: 'mix de legume la grătar', weight: '200 gr', price: '15 lei' },
      { name: 'PĂSTĂI AITE', description: 'fasole verde', weight: '200 gr', price: '12 lei' },
      { name: 'SOIA BOABE', description: 'soia boabe preparată', weight: '200 gr', price: '13 lei' },
      { name: 'CARTOFI PAI', description: 'cartofi prăjiți', weight: '200 gr', price: '9 lei' },
      { name: 'VARZĂ CĂLITĂ', description: 'varză călită tradițional', weight: '200 gr', price: '11 lei' },
      { name: 'MĂMĂLIGUȚĂ', description: 'mămăligă tradițională', weight: '200 gr', price: '8 lei' },
      { name: 'SPANAC', description: 'spanac proaspăt', weight: '300 gr', price: '16 lei' },
      { name: 'PERE-N LABOȘ', description: 'cartofi, ardei gras, condimente, apio, ceapă', weight: '200 gr', price: '10 lei' },
      { name: 'RISCAȘ CU CIUPERCI ȘI LEGUME', description: 'orez, ciuperci, legume', weight: '200 gr', price: '11 lei' },
      { name: 'PASULĂ ZOLITĂ CU PÂRGĂLAȘ', description: 'fasole, ceapă', weight: '330 gr', price: '18 lei' },
      { name: 'PASULĂ SCĂZUTĂ', description: 'fasole boabe, pastă de roșii, ceapă', weight: '300 gr', price: '18 lei' },
      { name: 'CARTOFI PAI CU AI', description: 'cartofi, usturoi', weight: '200 gr', price: '12 lei' },
      { name: 'CARTOFI PAI CU AI ȘI PARMEZAN', description: 'cartofi, parmezan, usturoi', weight: '200 gr', price: '13 lei' },
      { name: 'LEGUME TRASE LA TIGAIE', description: 'legume de sezon sote', weight: '200 gr', price: '14 lei' },
      { name: 'VARZĂ ROȘIE', description: 'varză roșie călită', weight: '180 gr', price: '15 lei' },
      { name: 'SPARANGHEL', description: 'sparanghel proaspăt', weight: '150 gr', price: '17 lei' },
    ]
  },
  selate: {
    name: 'Selate Însoțitoare',
    items: [
      { name: 'SELATĂ CA-N ARDEAL', description: 'castraveți, roșii, ardei, ceapă', weight: '150 gr', price: '9 lei' },
      { name: 'POPRICI COAPTE', description: 'ardei copți', weight: '150 gr', price: '9 lei' },
      { name: 'SELATĂ DE OGĂRCĂI', description: 'castraveți, ceapă', weight: '150 gr', price: '9 lei' },
      { name: 'SELATĂ DE CURECHI', description: 'varză proaspătă', weight: '150 gr', price: '9 lei' },
      { name: 'MORĂTURI FEL ȘI FEL', description: 'murături asortate', weight: '150 gr', price: '9 lei' },
      { name: 'SELATĂ DE CURECHI MURAT', description: 'varză murată', weight: '150 gr', price: '9 lei' },
    ]
  },
  zofturi: {
    name: 'Zofturi',
    items: [
      { name: 'SOS DE THIPER', description: 'piper verde, smântână dulce', weight: '50 gr', price: '6 lei' },
      { name: 'BARBEQUE CUM ZAC DOMNII', description: 'sos de roșii (dulce sau picant), boia afumată', weight: '50 gr', price: '6 lei' },
      { name: 'SOS DE CIUPERCI', description: 'mix de ciuperci, smântână dulce', weight: '50 gr', price: '6 lei' },
      { name: 'SOS DE OGĂRCĂI', description: 'castravete, smântână, usturoi', weight: '50 gr', price: '6 lei' },
      { name: 'MUJDEI', description: 'usturoi, ulei', weight: '50 gr', price: '6 lei' },
      { name: 'SOS DE HREAN CU SFECLĂ ROȘIE', description: 'hrean, sfeclă roșie', weight: '50 gr', price: '6 lei' },
      { name: 'SOS DE MUȘTAR', description: 'muștar, miere, iaurt, pătrunjel', weight: '50 gr', price: '6 lei' },
      { name: 'SOS DE USTUROI', description: 'usturoi, maioneză', weight: '50 gr', price: '6 lei' },
      { name: 'SOS DE HREAN', description: 'hrean ras în oțet', weight: '50 gr', price: '6 lei' },
      { name: 'PACA', description: 'slăninuță în straturi, cârnați de casă, smântână dulce', weight: '60 gr', price: '6 lei' },
      { name: 'DULCEAȚĂ DE ARDEI IUȚI', description: 'ardei iuți, zahăr', weight: '60 gr', price: '6 lei' },
    ]
  },
  dichiseli: {
    name: 'Dichiseli',
    items: [
      { name: 'PAPANAȘI FIERȚI', description: 'brânză de vaci, ouă, pesmet, dulceață', weight: '200 gr', price: '19 lei' },
      { name: 'LAPTE DE PASĂRE', description: 'lapte, ouă, vanilie', weight: '300 gr', price: '19 lei' },
      { name: 'PRĂJITURĂ DE CASĂ CU MERE', description: 'biscuiți, ouă, făină, margarină, mere, scorțișoară', weight: '200 gr', price: '18 lei' },
      { name: 'CREMĂ DE ZAHĂR ARS', description: 'ouă, zahăr, lapte, vanilie', weight: '150 gr', price: '17 lei' },
      { name: 'SOMLÓI GALUSKA', description: 'ouă, făină, lapte, nucă, stafide, frișcă', weight: '200 gr', price: '19 lei' },
      { name: 'ÎNGHEȚATĂ DE CASĂ', description: 'înghețată artizanală', weight: '180 gr', price: '18 lei' },
    ]
  },
};

const categories = Object.keys(menuData);

// Category Card Component - Compact for 3x3 grid
const CategoryCard = ({ categoryKey, data, onClick }) => {
  return (
    <button
      onClick={onClick}
      data-testid={`category-card-${categoryKey}`}
      className="group relative overflow-hidden rounded-lg sm:rounded-xl cursor-pointer w-full h-full"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={categoryImages[categoryKey]}
          alt={data.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 transition-all duration-300 group-hover:from-black/90" />
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-2 sm:p-3 md:p-4">
        <h3 className="font-['Playfair_Display'] text-xs sm:text-sm md:text-base lg:text-lg text-white font-semibold leading-tight group-hover:text-[#c9ab81] transition-colors duration-300">
          {data.name}
        </h3>
        <p className="text-white/60 text-[10px] sm:text-xs hidden sm:block">
          {data.items.length} preparate
        </p>
      </div>
    </button>
  );
};

// Menu Item Card Component
const MenuItemCard = ({ item, index, categoryKey }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const images = foodImages[categoryKey] || foodImages.mancari;
  const imageUrl = images[index % images.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      data-testid={`menu-item-${index}`}
      className="group flex flex-col md:flex-row gap-6 md:gap-8 py-8 border-b border-white/5 last:border-b-0"
    >
      {/* Image */}
      <div className="w-full md:w-44 h-44 md:h-32 flex-shrink-0 overflow-hidden rounded-xl">
        <img
          src={imageUrl}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-4">
          <div className="flex-1">
            <h3 className="font-['Playfair_Display'] text-lg md:text-xl text-white font-medium mb-2 group-hover:text-[#c9ab81] transition-colors duration-300">
              {item.name}
            </h3>
            <p className="text-white/50 text-sm md:text-base font-light leading-relaxed">
              {item.description}
            </p>
          </div>
          
          <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-1 mt-3 md:mt-0">
            <span className="text-white/40 text-sm">{item.weight}</span>
            <span className="font-['Playfair_Display'] text-xl md:text-2xl text-[#c9ab81] font-semibold">
              {item.price}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Menu Section Component
const MenuSection = ({ categoryKey, data }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      id={categoryKey}
      data-testid={`section-${categoryKey}`}
      className="py-16 md:py-20 scroll-mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-[1px] bg-[#c9ab81]/50" />
          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-white font-semibold">
            {data.name}
          </h2>
          <div className="flex-1 h-[1px] bg-[#c9ab81]/20" />
        </div>
        <p className="text-white/40 text-sm uppercase tracking-[0.2em] ml-16">
          {data.items.length} preparate
        </p>
      </motion.div>

      <div className="space-y-2">
        {data.items.map((item, index) => (
          <MenuItemCard
            key={index}
            item={item}
            index={index}
            categoryKey={categoryKey}
          />
        ))}
      </div>
    </section>
  );
};

// Scroll to Top Button
const ScrollToTopButton = ({ show }) => {
  const scrollToCategories = () => {
    const categoriesSection = document.getElementById('categories-section');
    if (categoriesSection) {
      categoriesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToCategories}
          data-testid="scroll-to-top-btn"
          className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-5 py-3 bg-[#c9ab81] text-[#0a0a0a] rounded-full font-medium text-sm uppercase tracking-wider hover:bg-[#b0956e] transition-colors duration-300 shadow-lg shadow-black/30"
        >
          <ChevronUp size={18} />
          <span className="hidden sm:inline">Categorii</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default function Meniu() {
  const [showScrollButton, setShowScrollButton] = useState(false);

  const handleCategoryClick = (categoryKey) => {
    const element = document.getElementById(categoryKey);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Show/hide scroll button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > window.innerHeight * 1.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main data-testid="meniu-page" className="bg-[#0a0a0a]">
      {/* Scroll Snap Container */}
      <div className="snap-y snap-mandatory h-screen overflow-y-auto scroll-smooth" style={{ scrollSnapType: 'y mandatory' }}>
        
        {/* Hero Section - First Snap Point */}
        <section className="snap-start h-screen relative overflow-hidden flex-shrink-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/olbquorw_Zama03.jpg.jpeg)`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <span className="text-[#c9ab81] text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 block">
                Descoperă
              </span>
              <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold mb-4">
                Meniul Nostru
              </h1>
              <div className="w-24 h-[2px] bg-[#c9ab81] mx-auto mb-8" />
              
              {/* Scroll indicator */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="text-white/50 text-xs uppercase tracking-widest"
              >
                Scroll pentru meniu
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Categories Section - Second Snap Point - Full Viewport 3x3 Grid */}
        <section 
          id="categories-section"
          className="snap-start h-screen relative flex-shrink-0 bg-[#0a0a0a]"
        >
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 z-10 pt-4 sm:pt-6 pb-2 sm:pb-4 px-4 sm:px-6 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent">
            <h2 className="font-['Playfair_Display'] text-xl sm:text-2xl md:text-3xl text-white font-medium text-center">
              Alege Categoria
            </h2>
            <p className="text-white/50 text-xs sm:text-sm text-center mt-1">
              Click pentru a vedea preparatele
            </p>
          </div>

          {/* 3x3 Grid - fits in viewport */}
          <div className="h-full pt-16 sm:pt-20 md:pt-24 pb-4 px-2 sm:px-4 md:px-6">
            <div 
              className="h-full grid grid-cols-3 grid-rows-3 gap-1.5 sm:gap-2 md:gap-3 lg:gap-4 max-w-6xl mx-auto"
              style={{ 
                height: 'calc(100vh - 5rem)',
              }}
            >
              {categories.map((categoryKey) => (
                <CategoryCard
                  key={categoryKey}
                  categoryKey={categoryKey}
                  data={menuData[categoryKey]}
                  onClick={() => handleCategoryClick(categoryKey)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Menu Content - Scrollable after snap sections */}
        <div className="snap-start min-h-screen bg-[#0a0a0a]">
          {/* Divider */}
          <div className="flex justify-center py-8 sm:py-12">
            <div className="flex items-center gap-4">
              <div className="w-16 sm:w-24 h-[1px] bg-[#c9ab81]/20" />
              <div className="w-2 h-2 bg-[#c9ab81]/40 rotate-45" />
              <div className="w-16 sm:w-24 h-[1px] bg-[#c9ab81]/20" />
            </div>
          </div>

          {/* Menu Sections */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
            {categories.map((categoryKey) => (
              <MenuSection
                key={categoryKey}
                categoryKey={categoryKey}
                data={menuData[categoryKey]}
              />
            ))}
          </div>

          {/* Bottom Decoration */}
          <div className="py-12 sm:py-16 flex justify-center">
            <div className="flex items-center gap-4">
              <div className="w-12 sm:w-16 h-[1px] bg-[#c9ab81]/30" />
              <img
                src="https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/2rsytl8w_Logo-Zama-footer.png"
                alt="Zama"
                className="h-10 sm:h-12 opacity-30"
              />
              <div className="w-12 sm:w-16 h-[1px] bg-[#c9ab81]/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button - Outside snap container */}
      <ScrollToTopButton show={showScrollButton} />
    </main>
  );
}
