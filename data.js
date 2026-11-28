/* =====================================================================
   CATÁLOGO DEL CONFIGURADOR
   ---------------------------------------------------------------------
   - Edita aquí productos, precios y especificaciones.
   - Precios referenciales en la moneda definida en STORE.currency.
   - Las medidas (mm) y potencias (W) son aproximadas: verificar con
     la ficha del fabricante antes de publicar.
   - "tiers" indica para qué uso es ideal cada producto:
       1 = Oficina · 2 = Hogar / Estudio · 3 = Gaming · 4 = Gaming extremo / Creador
   ===================================================================== */

window.STORE = {
  name: 'ArmaTuPC',            // Nombre que aparece en la cabecera
  currency: 'USD',
  locale: 'es-US',
  whatsapp: '',                 // Ej: '593991234567' (solo dígitos). Vacío = oculta el botón
  email: ''                     // Ej: 'ventas@tuempresa.com'. Vacío = oculta el botón
};

window.CATALOG = {

  /* ---------- GABINETES (solo Cooler Master y Antec) ----------
     formFactors: placas que admite · maxGpu: largo máx. tarjeta de video (mm)
     maxCooler: altura máx. disipador por aire (mm) · radiators: radiadores AIO admitidos
     psu: formatos de fuente admitidos (los ATX aceptan SFX con adaptador)            */
  cases: [
    { id: 'ant-vsk10',  brand: 'Antec',         name: 'VSK10',                    price: 45,  tiers: [1, 2],       formFactors: ['mATX', 'ITX'],        maxGpu: 270, maxCooler: 150, radiators: [120],                psu: ['ATX', 'SFX'] },
    { id: 'ant-nx200m', brand: 'Antec',         name: 'NX200M',                   price: 50,  tiers: [1, 2, 3],    formFactors: ['mATX', 'ITX'],        maxGpu: 300, maxCooler: 158, radiators: [120, 240],           psu: ['ATX', 'SFX'] },
    { id: 'cm-q300l',   brand: 'Cooler Master', name: 'MasterBox Q300L',          price: 55,  tiers: [1, 2, 3],    formFactors: ['mATX', 'ITX'],        maxGpu: 360, maxCooler: 157, radiators: [120, 240],           psu: ['ATX', 'SFX'] },
    { id: 'cm-mb311l',  brand: 'Cooler Master', name: 'MasterBox MB311L ARGB',    price: 65,  tiers: [2, 3],       formFactors: ['mATX', 'ITX'],        maxGpu: 344, maxCooler: 166, radiators: [120, 240],           psu: ['ATX', 'SFX'] },
    { id: 'ant-nx410',  brand: 'Antec',         name: 'NX410',                    price: 70,  tiers: [2, 3],       formFactors: ['ATX', 'mATX', 'ITX'], maxGpu: 330, maxCooler: 160, radiators: [120, 240, 280],      psu: ['ATX', 'SFX'] },
    { id: 'ant-df700',  brand: 'Antec',         name: 'DF700 Flux',               price: 95,  tiers: [3, 4],       formFactors: ['ATX', 'mATX', 'ITX'], maxGpu: 400, maxCooler: 170, radiators: [120, 240, 280, 360], psu: ['ATX', 'SFX'] },
    { id: 'cm-td500',   brand: 'Cooler Master', name: 'MasterBox TD500 Mesh V2',  price: 110, tiers: [3, 4],       formFactors: ['ATX', 'mATX', 'ITX'], maxGpu: 410, maxCooler: 165, radiators: [120, 240, 280, 360], psu: ['ATX', 'SFX'] },
    { id: 'cm-nr200p',  brand: 'Cooler Master', name: 'MasterBox NR200P V2 (compacto)', price: 120, tiers: [2, 3, 4], formFactors: ['ITX'],             maxGpu: 336, maxCooler: 155, radiators: [120, 240, 280],      psu: ['SFX'] },
    { id: 'cm-haf500',  brand: 'Cooler Master', name: 'HAF 500',                  price: 130, tiers: [3, 4],       formFactors: ['ATX', 'mATX', 'ITX'], maxGpu: 410, maxCooler: 167, radiators: [120, 240, 280, 360], psu: ['ATX', 'SFX'] },
    { id: 'ant-c8',     brand: 'Antec',         name: 'C8',                       price: 140, tiers: [4],          formFactors: ['ATX', 'mATX', 'ITX'], maxGpu: 420, maxCooler: 175, radiators: [120, 240, 280, 360], psu: ['ATX', 'SFX'] }
  ],

  /* ---------- PLACAS MADRE (solo ASUS y Gigabyte) ----------
     oc: permite overclock del procesador · m2 / sata: cantidad de puertos         */
  boards: [
    // ASUS · Intel
    { id: 'asus-h610m-e-d4',   brand: 'ASUS', name: 'PRIME H610M-E D4',              price: 95,  tiers: [1, 2],    socket: 'LGA1700', chipset: 'H610', form: 'mATX', memType: 'DDR4', memSlots: 2, maxMem: 64,  m2: 1, sata: 4, wifi: false, oc: false },
    { id: 'asus-b760m-a-d4',   brand: 'ASUS', name: 'PRIME B760M-A WIFI D4',         price: 150, tiers: [2, 3],    socket: 'LGA1700', chipset: 'B760', form: 'mATX', memType: 'DDR4', memSlots: 4, maxMem: 128, m2: 2, sata: 4, wifi: true,  oc: false },
    { id: 'asus-tuf-b760-plus',brand: 'ASUS', name: 'TUF GAMING B760-PLUS WIFI',     price: 200, tiers: [3],       socket: 'LGA1700', chipset: 'B760', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 3, sata: 4, wifi: true,  oc: false },
    { id: 'asus-strix-z790-e', brand: 'ASUS', name: 'ROG STRIX Z790-E GAMING WIFI II', price: 450, tiers: [4],     socket: 'LGA1700', chipset: 'Z790', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 5, sata: 4, wifi: true,  oc: true },
    { id: 'asus-prime-z890-p', brand: 'ASUS', name: 'PRIME Z890-P WIFI',             price: 250, tiers: [3, 4],    socket: 'LGA1851', chipset: 'Z890', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 4, sata: 4, wifi: true,  oc: true },
    // ASUS · AMD
    { id: 'asus-prime-a520m-k',brand: 'ASUS', name: 'PRIME A520M-K',                 price: 70,  tiers: [1, 2],    socket: 'AM4',     chipset: 'A520', form: 'mATX', memType: 'DDR4', memSlots: 2, maxMem: 64,  m2: 1, sata: 4, wifi: false, oc: false },
    { id: 'asus-tuf-b550m',    brand: 'ASUS', name: 'TUF GAMING B550M-PLUS WIFI II', price: 150, tiers: [2, 3],    socket: 'AM4',     chipset: 'B550', form: 'mATX', memType: 'DDR4', memSlots: 4, maxMem: 128, m2: 2, sata: 4, wifi: true,  oc: true },
    { id: 'asus-tuf-b650-plus',brand: 'ASUS', name: 'TUF GAMING B650-PLUS WIFI',     price: 200, tiers: [3],       socket: 'AM5',     chipset: 'B650', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 3, sata: 4, wifi: true,  oc: true },
    { id: 'asus-strix-b650e-i',brand: 'ASUS', name: 'ROG STRIX B650E-I GAMING WIFI', price: 300, tiers: [3, 4],    socket: 'AM5',     chipset: 'B650E', form: 'ITX', memType: 'DDR5', memSlots: 2, maxMem: 96,  m2: 2, sata: 2, wifi: true,  oc: true },
    { id: 'asus-strix-x870e-e',brand: 'ASUS', name: 'ROG STRIX X870E-E GAMING WIFI', price: 480, tiers: [4],       socket: 'AM5',     chipset: 'X870E', form: 'ATX', memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 5, sata: 4, wifi: true,  oc: true },
    // Gigabyte · Intel
    { id: 'gb-h610m-s2h-d4',   brand: 'Gigabyte', name: 'H610M S2H DDR4',            price: 85,  tiers: [1, 2],    socket: 'LGA1700', chipset: 'H610', form: 'mATX', memType: 'DDR4', memSlots: 2, maxMem: 64,  m2: 1, sata: 4, wifi: false, oc: false },
    { id: 'gb-b760m-ds3h-d4',  brand: 'Gigabyte', name: 'B760M DS3H DDR4',           price: 120, tiers: [1, 2, 3], socket: 'LGA1700', chipset: 'B760', form: 'mATX', memType: 'DDR4', memSlots: 4, maxMem: 128, m2: 2, sata: 4, wifi: false, oc: false },
    { id: 'gb-b760i-pro-d4',   brand: 'Gigabyte', name: 'B760I AORUS PRO DDR4',      price: 200, tiers: [2, 3],    socket: 'LGA1700', chipset: 'B760', form: 'ITX',  memType: 'DDR4', memSlots: 2, maxMem: 64,  m2: 2, sata: 2, wifi: true,  oc: false },
    { id: 'gb-b760-elite-ax',  brand: 'Gigabyte', name: 'B760 AORUS ELITE AX',       price: 210, tiers: [3],       socket: 'LGA1700', chipset: 'B760', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 3, sata: 4, wifi: true,  oc: false },
    { id: 'gb-z790-elite-ax',  brand: 'Gigabyte', name: 'Z790 AORUS ELITE AX',       price: 280, tiers: [3, 4],    socket: 'LGA1700', chipset: 'Z790', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 4, sata: 6, wifi: true,  oc: true },
    { id: 'gb-z890-elite',     brand: 'Gigabyte', name: 'Z890 AORUS ELITE WIFI7',    price: 300, tiers: [3, 4],    socket: 'LGA1851', chipset: 'Z890', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 256, m2: 4, sata: 4, wifi: true,  oc: true },
    // Gigabyte · AMD
    { id: 'gb-a520m-k-v2',     brand: 'Gigabyte', name: 'A520M K V2',                price: 65,  tiers: [1, 2],    socket: 'AM4',     chipset: 'A520', form: 'mATX', memType: 'DDR4', memSlots: 2, maxMem: 64,  m2: 1, sata: 4, wifi: false, oc: false },
    { id: 'gb-b550m-ds3h',     brand: 'Gigabyte', name: 'B550M DS3H',                price: 100, tiers: [1, 2, 3], socket: 'AM4',     chipset: 'B550', form: 'mATX', memType: 'DDR4', memSlots: 4, maxMem: 128, m2: 2, sata: 4, wifi: false, oc: true },
    { id: 'gb-b650m-gx-ax',    brand: 'Gigabyte', name: 'B650M GAMING X AX',         price: 170, tiers: [2, 3],    socket: 'AM5',     chipset: 'B650', form: 'mATX', memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 2, sata: 4, wifi: true,  oc: true },
    { id: 'gb-b650-elite-ax',  brand: 'Gigabyte', name: 'B650 AORUS ELITE AX',       price: 220, tiers: [3, 4],    socket: 'AM5',     chipset: 'B650', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 192, m2: 3, sata: 4, wifi: true,  oc: true },
    { id: 'gb-b650i-ultra',    brand: 'Gigabyte', name: 'B650I AORUS ULTRA',         price: 280, tiers: [3, 4],    socket: 'AM5',     chipset: 'B650', form: 'ITX',  memType: 'DDR5', memSlots: 2, maxMem: 96,  m2: 3, sata: 2, wifi: true,  oc: true },
    { id: 'gb-x870-elite',     brand: 'Gigabyte', name: 'X870 AORUS ELITE WIFI7',    price: 300, tiers: [4],       socket: 'AM5',     chipset: 'X870', form: 'ATX',  memType: 'DDR5', memSlots: 4, maxMem: 256, m2: 4, sata: 4, wifi: true,  oc: true }
  ],

  /* ---------- PROCESADORES (Intel y AMD) ----------
     tdp: potencia base (requisito mínimo del disipador) · power: consumo pico estimado
     igpu: tiene gráficos integrados · cooler: incluye disipador en caja
     bios: chipsets en los que podría requerir actualizar BIOS                       */
  cpus: [
    // Intel
    { id: 'i3-12100',   brand: 'Intel', name: 'Core i3-12100',       price: 110, tiers: [1],       socket: 'LGA1700', cores: 4,  threads: 8,  tdp: 60,  power: 89,  igpu: true,  cooler: true,  unlocked: false, memTypes: ['DDR4', 'DDR5'] },
    { id: 'i5-12400',   brand: 'Intel', name: 'Core i5-12400',       price: 140, tiers: [1, 2],    socket: 'LGA1700', cores: 6,  threads: 12, tdp: 65,  power: 117, igpu: true,  cooler: true,  unlocked: false, memTypes: ['DDR4', 'DDR5'] },
    { id: 'i5-12400f',  brand: 'Intel', name: 'Core i5-12400F',      price: 110, tiers: [2, 3],    socket: 'LGA1700', cores: 6,  threads: 12, tdp: 65,  power: 117, igpu: false, cooler: true,  unlocked: false, memTypes: ['DDR4', 'DDR5'] },
    { id: 'i5-13400',   brand: 'Intel', name: 'Core i5-13400',       price: 190, tiers: [2, 3],    socket: 'LGA1700', cores: 10, threads: 16, tdp: 65,  power: 148, igpu: true,  cooler: true,  unlocked: false, memTypes: ['DDR4', 'DDR5'], bios: ['H610'] },
    { id: 'i5-14600k',  brand: 'Intel', name: 'Core i5-14600K',      price: 250, tiers: [3],       socket: 'LGA1700', cores: 14, threads: 20, tdp: 125, power: 181, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR4', 'DDR5'], bios: ['H610', 'B760', 'Z790'] },
    { id: 'i7-14700k',  brand: 'Intel', name: 'Core i7-14700K',      price: 330, tiers: [3, 4],    socket: 'LGA1700', cores: 20, threads: 28, tdp: 125, power: 253, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR4', 'DDR5'], bios: ['H610', 'B760', 'Z790'] },
    { id: 'i9-14900k',  brand: 'Intel', name: 'Core i9-14900K',      price: 430, tiers: [4],       socket: 'LGA1700', cores: 24, threads: 32, tdp: 125, power: 253, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR4', 'DDR5'], bios: ['H610', 'B760', 'Z790'] },
    { id: 'u5-245k',    brand: 'Intel', name: 'Core Ultra 5 245K',   price: 260, tiers: [3],       socket: 'LGA1851', cores: 14, threads: 14, tdp: 125, power: 159, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR5'] },
    { id: 'u7-265k',    brand: 'Intel', name: 'Core Ultra 7 265K',   price: 330, tiers: [3, 4],    socket: 'LGA1851', cores: 20, threads: 20, tdp: 125, power: 250, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR5'] },
    { id: 'u9-285k',    brand: 'Intel', name: 'Core Ultra 9 285K',   price: 580, tiers: [4],       socket: 'LGA1851', cores: 24, threads: 24, tdp: 125, power: 250, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR5'] },
    // AMD
    { id: 'r5-5600g',   brand: 'AMD',   name: 'Ryzen 5 5600G',       price: 120, tiers: [1, 2],    socket: 'AM4',     cores: 6,  threads: 12, tdp: 65,  power: 88,  igpu: true,  cooler: true,  unlocked: true,  memTypes: ['DDR4'] },
    { id: 'r5-5600',    brand: 'AMD',   name: 'Ryzen 5 5600',        price: 100, tiers: [2, 3],    socket: 'AM4',     cores: 6,  threads: 12, tdp: 65,  power: 88,  igpu: false, cooler: true,  unlocked: true,  memTypes: ['DDR4'] },
    { id: 'r7-5700x',   brand: 'AMD',   name: 'Ryzen 7 5700X',       price: 140, tiers: [2, 3],    socket: 'AM4',     cores: 8,  threads: 16, tdp: 65,  power: 88,  igpu: false, cooler: false, unlocked: true,  memTypes: ['DDR4'] },
    { id: 'r7-5800x3d', brand: 'AMD',   name: 'Ryzen 7 5800X3D',     price: 320, tiers: [3],       socket: 'AM4',     cores: 8,  threads: 16, tdp: 105, power: 142, igpu: false, cooler: false, unlocked: true,  memTypes: ['DDR4'] },
    { id: 'r5-7600',    brand: 'AMD',   name: 'Ryzen 5 7600',        price: 190, tiers: [2, 3],    socket: 'AM5',     cores: 6,  threads: 12, tdp: 65,  power: 88,  igpu: true,  cooler: true,  unlocked: true,  memTypes: ['DDR5'] },
    { id: 'r5-8600g',   brand: 'AMD',   name: 'Ryzen 5 8600G',       price: 200, tiers: [1, 2],    socket: 'AM5',     cores: 6,  threads: 12, tdp: 65,  power: 88,  igpu: true,  cooler: true,  unlocked: true,  memTypes: ['DDR5'], bios: ['B650', 'B650E'] },
    { id: 'r5-9600x',   brand: 'AMD',   name: 'Ryzen 5 9600X',       price: 220, tiers: [3],       socket: 'AM5',     cores: 6,  threads: 12, tdp: 65,  power: 88,  igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR5'], bios: ['B650', 'B650E'] },
    { id: 'r7-7800x3d', brand: 'AMD',   name: 'Ryzen 7 7800X3D',     price: 400, tiers: [3, 4],    socket: 'AM5',     cores: 8,  threads: 16, tdp: 120, power: 162, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR5'] },
    { id: 'r7-9800x3d', brand: 'AMD',   name: 'Ryzen 7 9800X3D',     price: 480, tiers: [4],       socket: 'AM5',     cores: 8,  threads: 16, tdp: 120, power: 162, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR5'], bios: ['B650', 'B650E'] },
    { id: 'r9-9950x',   brand: 'AMD',   name: 'Ryzen 9 9950X',       price: 580, tiers: [4],       socket: 'AM5',     cores: 16, threads: 32, tdp: 170, power: 230, igpu: true,  cooler: false, unlocked: true,  memTypes: ['DDR5'], bios: ['B650', 'B650E'] }
  ],

  /* ---------- MEMORIA RAM ---------- */
  ram: [
    { id: 'd4-8-1',   brand: 'Kingston', name: 'FURY Beast 8 GB (1×8) DDR4-3200',          price: 25,  tiers: [1],       type: 'DDR4', capacity: 8,  modules: 1, speed: 3200 },
    { id: 'd4-16-1',  brand: 'Corsair',  name: 'Vengeance LPX 16 GB (1×16) DDR4-3200',     price: 40,  tiers: [1, 2],    type: 'DDR4', capacity: 16, modules: 1, speed: 3200 },
    { id: 'd4-16-2',  brand: 'Kingston', name: 'FURY Beast 16 GB (2×8) DDR4-3200',         price: 45,  tiers: [1, 2, 3], type: 'DDR4', capacity: 16, modules: 2, speed: 3200 },
    { id: 'd4-32-2',  brand: 'Corsair',  name: 'Vengeance LPX 32 GB (2×16) DDR4-3200',     price: 75,  tiers: [2, 3],    type: 'DDR4', capacity: 32, modules: 2, speed: 3200 },
    { id: 'd4-32-36', brand: 'Kingston', name: 'FURY Beast RGB 32 GB (2×16) DDR4-3600',    price: 90,  tiers: [3],       type: 'DDR4', capacity: 32, modules: 2, speed: 3600 },
    { id: 'd4-64-2',  brand: 'Corsair',  name: 'Vengeance LPX 64 GB (2×32) DDR4-3200',     price: 140, tiers: [4],       type: 'DDR4', capacity: 64, modules: 2, speed: 3200 },
    { id: 'd5-16-1',  brand: 'Kingston', name: 'FURY Beast 16 GB (1×16) DDR5-5200',        price: 50,  tiers: [1, 2],    type: 'DDR5', capacity: 16, modules: 1, speed: 5200 },
    { id: 'd5-16-2',  brand: 'Kingston', name: 'FURY Beast 16 GB (2×8) DDR5-5600',         price: 60,  tiers: [2],       type: 'DDR5', capacity: 16, modules: 2, speed: 5600 },
    { id: 'd5-32-2',  brand: 'Kingston', name: 'FURY Beast 32 GB (2×16) DDR5-6000',        price: 110, tiers: [3],       type: 'DDR5', capacity: 32, modules: 2, speed: 6000 },
    { id: 'd5-32-rgb',brand: 'Corsair',  name: 'Vengeance RGB 32 GB (2×16) DDR5-6000 CL30',price: 130, tiers: [3, 4],    type: 'DDR5', capacity: 32, modules: 2, speed: 6000 },
    { id: 'd5-64-2',  brand: 'Corsair',  name: 'Vengeance 64 GB (2×32) DDR5-6000',         price: 220, tiers: [4],       type: 'DDR5', capacity: 64, modules: 2, speed: 6000 },
    { id: 'd5-96-2',  brand: 'Corsair',  name: 'Vengeance 96 GB (2×48) DDR5-5600',         price: 300, tiers: [4],       type: 'DDR5', capacity: 96, modules: 2, speed: 5600 }
  ],

  /* ---------- DISIPADORES ----------
     kind: 'air' (usa height) o 'aio' (usa radiator) · tdp: capacidad de disipación (W)
     El primer ítem (stock) solo está disponible si el procesador incluye disipador. */
  coolers: [
    { id: 'stock',        brand: '—',             name: 'Disipador incluido con el procesador', price: 0, tiers: [1, 2], stock: true },
    { id: 'ant-a30pro',   brand: 'Antec',         name: 'A30 Pro',                    price: 20,  tiers: [1, 2],    kind: 'air', height: 132, tdp: 95,  sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'] },
    { id: 'cm-hyper212',  brand: 'Cooler Master', name: 'Hyper 212 Black',            price: 35,  tiers: [2, 3],    kind: 'air', height: 154, tdp: 180, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'] },
    { id: 'dc-ak400',     brand: 'DeepCool',      name: 'AK400',                      price: 35,  tiers: [2, 3],    kind: 'air', height: 155, tdp: 220, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'] },
    { id: 'cm-hyper622',  brand: 'Cooler Master', name: 'Hyper 622 Halo',             price: 65,  tiers: [3, 4],    kind: 'air', height: 154, tdp: 240, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'] },
    { id: 'nt-d15g2',     brand: 'Noctua',        name: 'NH-D15 G2',                  price: 150, tiers: [4],       kind: 'air', height: 168, tdp: 260, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'] },
    { id: 'cm-ml240',     brand: 'Cooler Master', name: 'MasterLiquid 240L Core ARGB',price: 85,  tiers: [3, 4],    kind: 'aio', radiator: 240, tdp: 250, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'] },
    { id: 'ant-vortex360',brand: 'Antec',         name: 'Vortex 360 ARGB',            price: 95,  tiers: [4],       kind: 'aio', radiator: 360, tdp: 300, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'] },
    { id: 'cm-ml360',     brand: 'Cooler Master', name: 'MasterLiquid 360L Core ARGB',price: 110, tiers: [4],       kind: 'aio', radiator: 360, tdp: 300, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'] }
  ],

  /* ---------- TARJETAS DE VIDEO ----------
     length: largo (mm) · power: consumo (W) · minPsu: fuente mínima recomendada por el fabricante
     El primer ítem (none) solo está disponible si el procesador tiene gráficos integrados. */
  gpus: [
    { id: 'none',      brand: '—',      name: 'Sin tarjeta de video (gráficos integrados)', price: 0, tiers: [1, 2], none: true },
    { id: 'arc-a380',  brand: 'Intel',  name: 'Arc A380 6 GB (ASRock Challenger)',      price: 130,  tiers: [2],    vram: 6,  length: 222, power: 75,  minPsu: 450 },
    { id: 'rtx3050',   brand: 'NVIDIA', name: 'GeForce RTX 3050 6 GB (ASUS Dual)',      price: 180,  tiers: [2, 3], vram: 6,  length: 200, power: 70,  minPsu: 300 },
    { id: 'rx7600',    brand: 'AMD',    name: 'Radeon RX 7600 8 GB (Gigabyte Gaming OC)', price: 270, tiers: [3],   vram: 8,  length: 282, power: 165, minPsu: 550 },
    { id: 'rtx4060',   brand: 'NVIDIA', name: 'GeForce RTX 4060 8 GB (Gigabyte Eagle OC)', price: 300, tiers: [3],  vram: 8,  length: 272, power: 115, minPsu: 550 },
    { id: 'rtx5060',   brand: 'NVIDIA', name: 'GeForce RTX 5060 8 GB (ASUS Dual)',      price: 320,  tiers: [3],    vram: 8,  length: 229, power: 145, minPsu: 550 },
    { id: 'rx9060xt',  brand: 'AMD',    name: 'Radeon RX 9060 XT 16 GB (Gigabyte Gaming OC)', price: 380, tiers: [3], vram: 16, length: 281, power: 182, minPsu: 600 },
    { id: 'rtx5060ti', brand: 'NVIDIA', name: 'GeForce RTX 5060 Ti 16 GB (ASUS Prime)', price: 450,  tiers: [3, 4], vram: 16, length: 304, power: 180, minPsu: 600 },
    { id: 'rtx5070',   brand: 'NVIDIA', name: 'GeForce RTX 5070 12 GB (Gigabyte Windforce OC)', price: 580, tiers: [3, 4], vram: 12, length: 288, power: 250, minPsu: 650 },
    { id: 'rx9070xt',  brand: 'AMD',    name: 'Radeon RX 9070 XT 16 GB (Gigabyte Gaming OC)', price: 700, tiers: [4], vram: 16, length: 288, power: 304, minPsu: 750 },
    { id: 'rtx5070ti', brand: 'NVIDIA', name: 'GeForce RTX 5070 Ti 16 GB (ASUS TUF Gaming)', price: 900, tiers: [4], vram: 16, length: 348, power: 300, minPsu: 750 },
    { id: 'rtx5080',   brand: 'NVIDIA', name: 'GeForce RTX 5080 16 GB (Gigabyte Gaming OC)', price: 1250, tiers: [4], vram: 16, length: 340, power: 360, minPsu: 850 },
    { id: 'rtx5090',   brand: 'NVIDIA', name: 'GeForce RTX 5090 32 GB (ASUS ROG Astral)', price: 2800, tiers: [4], vram: 32, length: 358, power: 575, minPsu: 1000 }
  ],

  /* ---------- ALMACENAMIENTO (selección múltiple) ----------
     iface: 'M.2' usa ranuras M.2 de la placa · 'SATA' usa puertos SATA */
  storage: [
    { id: 'nv3-500',   brand: 'Kingston',  name: 'NV3 500 GB NVMe',              price: 40,  tiers: [1, 2],       iface: 'M.2',  type: 'SSD NVMe', capacity: '500 GB', power: 6 },
    { id: 'nv3-1t',    brand: 'Kingston',  name: 'NV3 1 TB NVMe',                price: 60,  tiers: [1, 2, 3],    iface: 'M.2',  type: 'SSD NVMe', capacity: '1 TB',   power: 6 },
    { id: 'sn850x-1t', brand: 'WD',        name: 'WD_BLACK SN850X 1 TB NVMe Gen4', price: 90, tiers: [3, 4],      iface: 'M.2',  type: 'SSD NVMe', capacity: '1 TB',   power: 7 },
    { id: 't500-2t',   brand: 'Crucial',   name: 'T500 2 TB NVMe Gen4',          price: 140, tiers: [3, 4],       iface: 'M.2',  type: 'SSD NVMe', capacity: '2 TB',   power: 7 },
    { id: '990pro-2t', brand: 'Samsung',   name: '990 PRO 2 TB NVMe Gen4',       price: 170, tiers: [4],          iface: 'M.2',  type: 'SSD NVMe', capacity: '2 TB',   power: 8 },
    { id: 'a400-480',  brand: 'Kingston',  name: 'A400 480 GB SATA',             price: 35,  tiers: [1],          iface: 'SATA', type: 'SSD SATA', capacity: '480 GB', power: 3 },
    { id: 'mx500-1t',  brand: 'Crucial',   name: 'MX500 1 TB SATA',              price: 70,  tiers: [1, 2],       iface: 'SATA', type: 'SSD SATA', capacity: '1 TB',   power: 3 },
    { id: 'bc-2t',     brand: 'Seagate',   name: 'BarraCuda 2 TB 7200 rpm',      price: 60,  tiers: [1, 2, 3, 4], iface: 'SATA', type: 'HDD',      capacity: '2 TB',   power: 8 },
    { id: 'wdblue-4t', brand: 'WD',        name: 'Blue 4 TB 5400 rpm',           price: 90,  tiers: [2, 3, 4],    iface: 'SATA', type: 'HDD',      capacity: '4 TB',   power: 7 }
  ],

  /* ---------- FUENTES DE PODER ---------- */
  psus: [
    { id: 'ant-csk550',  brand: 'Antec',         name: 'CSK550 80+ Bronze',             price: 50,  tiers: [1, 2],    watts: 550,  form: 'ATX', cert: '80+ Bronze',   modular: 'No' },
    { id: 'cm-mwe550',   brand: 'Cooler Master', name: 'MWE 550 Bronze V2',             price: 55,  tiers: [1, 2, 3], watts: 550,  form: 'ATX', cert: '80+ Bronze',   modular: 'No' },
    { id: 'cm-mwe650g',  brand: 'Cooler Master', name: 'MWE Gold 650 V2',               price: 80,  tiers: [2, 3],    watts: 650,  form: 'ATX', cert: '80+ Gold',     modular: 'No' },
    { id: 'cm-v650sfx',  brand: 'Cooler Master', name: 'V650 SFX Gold',                 price: 130, tiers: [2, 3],    watts: 650,  form: 'SFX', cert: '80+ Gold',     modular: 'Total' },
    { id: 'ant-ne750',   brand: 'Antec',         name: 'NeoECO 750 Gold Modular',       price: 100, tiers: [3, 4],    watts: 750,  form: 'ATX', cert: '80+ Gold',     modular: 'Total' },
    { id: 'cm-mwe850g',  brand: 'Cooler Master', name: 'MWE Gold 850 V2 Full Modular',  price: 120, tiers: [3, 4],    watts: 850,  form: 'ATX', cert: '80+ Gold',     modular: 'Total' },
    { id: 'cm-v850sfx',  brand: 'Cooler Master', name: 'V850 SFX Gold',                 price: 160, tiers: [3, 4],    watts: 850,  form: 'SFX', cert: '80+ Gold',     modular: 'Total' },
    { id: 'ant-hcg1000', brand: 'Antec',         name: 'HCG1000 Extreme Gold',          price: 190, tiers: [4],       watts: 1000, form: 'ATX', cert: '80+ Gold',     modular: 'Total' },
    { id: 'cm-v1300p',   brand: 'Cooler Master', name: 'V1300 Platinum',                price: 280, tiers: [4],       watts: 1300, form: 'ATX', cert: '80+ Platinum', modular: 'Total' }
  ]
};
