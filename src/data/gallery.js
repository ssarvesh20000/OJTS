// Completed installs shown on the Gallery page. `front`/`rear` are the tint
// shades used; add or reorder entries here to change the gallery. Images are
// 1440px square webp (before/after shots stacked) in src/assets/gallery.
import lamborghiniRevuelto from '../assets/gallery/lamborghini-revuelto.webp';
import lamborghiniHuracan from '../assets/gallery/lamborghini-huracan.webp';
import lamborghiniUrus from '../assets/gallery/lamborghini-urus.webp';
import porsche911Gt3 from '../assets/gallery/porsche-911-gt3.webp';
import mercedesAmgGt63 from '../assets/gallery/mercedes-amg-gt63.webp';
import corvetteZr1 from '../assets/gallery/corvette-zr1.webp';
import toyotaSupra from '../assets/gallery/toyota-supra.webp';
import acuraNsx from '../assets/gallery/acura-nsx.webp';
import cadillacEscaladeV from '../assets/gallery/cadillac-escalade-v.webp';
import mercedesG63 from '../assets/gallery/mercedes-g63.webp';
import mercedesSClass from '../assets/gallery/mercedes-s-class.webp';
import porscheCayenneCoupe from '../assets/gallery/porsche-cayenne-coupe.webp';
import porschePanameraGts from '../assets/gallery/porsche-panamera-gts.webp';
import lucidAir from '../assets/gallery/lucid-air.webp';
import lucidGravity from '../assets/gallery/lucid-gravity.webp';
import teslaModelX from '../assets/gallery/tesla-model-x.webp';
import teslaCybertruck from '../assets/gallery/tesla-cybertruck.webp';
import jaguarFPaceSvr from '../assets/gallery/jaguar-f-pace-svr.webp';
import bmwX3M from '../assets/gallery/bmw-x3-m.webp';
import bmwM4 from '../assets/gallery/bmw-m4.webp';
import bmwfourSeriesGranCoupe from '../assets/gallery/bmw-4-series-gran-coupe.webp';
import fordMustangDarkHorse from '../assets/gallery/ford-mustang-dark-horse.webp';
import fordMustangGt from '../assets/gallery/ford-mustang-gt.webp';
import hondaCivicTypeR from '../assets/gallery/honda-civic-type-r.webp';
import acuraIntegra from '../assets/gallery/acura-integra.webp';
import rivianR1s from '../assets/gallery/rivian-r1s.webp';
import teslaModelYBlue from '../assets/gallery/tesla-model-y-blue.webp';
import teslaModelYSilver from '../assets/gallery/tesla-model-y-silver.webp';
import toyotaRav4 from '../assets/gallery/toyota-rav4.webp';

export const GALLERY = [
  { src: lamborghiniRevuelto, make: 'Lamborghini', model: 'Revuelto', front: '20%', rear: '20%' },
  { src: lamborghiniHuracan, make: 'Lamborghini', model: 'Huracán EVO', front: '5%', rear: '5%' },
  { src: lamborghiniUrus, make: 'Lamborghini', model: 'Urus', front: '20%', rear: '5%' },
  { src: porsche911Gt3, make: 'Porsche', model: '911 GT3', front: '35%', rear: '20%' },
  { src: mercedesAmgGt63, make: 'Mercedes-AMG', model: 'GT 63', front: '20%', rear: '5%' },
  { src: corvetteZr1, make: 'Chevrolet', model: 'Corvette ZR1', front: '5%', rear: '5%' },
  { src: toyotaSupra, make: 'Toyota', model: 'GR Supra', front: '5%', rear: '5%' },
  { src: acuraNsx, make: 'Acura', model: 'NSX', front: '35%', rear: '35%' },
  { src: cadillacEscaladeV, make: 'Cadillac', model: 'Escalade-V', front: '5%', rear: '5%' },
  { src: mercedesG63, make: 'Mercedes-AMG', model: 'G 63', front: '35%', rear: '35%' },
  { src: mercedesSClass, make: 'Mercedes-Benz', model: 'S-Class', front: '35%', rear: '20%' },
  { src: porscheCayenneCoupe, make: 'Porsche', model: 'Cayenne Coupe', front: '20%', rear: '5%' },
  { src: porschePanameraGts, make: 'Porsche', model: 'Panamera GTS', front: '50%', rear: '20%' },
  { src: lucidAir, make: 'Lucid', model: 'Air', front: '20%', rear: '5%' },
  { src: lucidGravity, make: 'Lucid', model: 'Gravity', front: '20%', rear: '5%' },
  { src: teslaModelX, make: 'Tesla', model: 'Model X', front: '20%', rear: '5%' },
  { src: teslaCybertruck, make: 'Tesla', model: 'Cybertruck', front: '35%', rear: '20%' },
  { src: jaguarFPaceSvr, make: 'Jaguar', model: 'F-Pace SVR', front: '35%', rear: '5%' },
  { src: bmwX3M, make: 'BMW', model: 'X3 M', front: '20%', rear: '5%' },
  { src: bmwM4, make: 'BMW', model: 'M4', front: '35%', rear: '20%' },
  { src: bmwfourSeriesGranCoupe, make: 'BMW', model: '4 Series Gran Coupe', front: '35%', rear: '15%' },
  { src: fordMustangDarkHorse, make: 'Ford', model: 'Mustang Dark Horse', front: '35%', rear: '5%' },
  { src: fordMustangGt, make: 'Ford', model: 'Mustang GT', front: '35%', rear: '5%' },
  { src: hondaCivicTypeR, make: 'Honda', model: 'Civic Type R', front: '5%', rear: '5%' },
  { src: acuraIntegra, make: 'Acura', model: 'Integra', front: '35%', rear: '5%' },
  { src: rivianR1s, make: 'Rivian', model: 'R1S', front: '35%', rear: '20%' },
  { src: teslaModelYBlue, make: 'Tesla', model: 'Model Y', front: '35%', rear: '5%' },
  { src: teslaModelYSilver, make: 'Tesla', model: 'Model Y', front: '35%', rear: '5%' },
  { src: toyotaRav4, make: 'Toyota', model: 'RAV4', front: '20%', rear: '20%' },
];

export function tintSummary({ front, rear }) {
  return front === rear ? `${front} all around` : `${front} front • ${rear} rear`;
}
