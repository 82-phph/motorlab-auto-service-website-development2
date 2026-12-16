export type ProductCategoryId = "oils" | "brakes" | "filters" | "ignition" | "suspension" | "tires" | "light";

export type StockStatus = "in-stock" | "order";

export interface Compatibility {
  make: string;
  models: string[];
}

export interface Product {
  slug: string;
  name: string;
  brand: string;
  category: ProductCategoryId;
  price: number;
  oldPrice?: number;
  stock: StockStatus;
  sku: string;
  image: string;
  short: string;
  description: string;
  specs: { label: string; value: string }[];
  /** Если true — подходит ко всем автомобилям, список совместимости не ограничен */
  universal?: boolean;
  compatibility: Compatibility[];
  /** Индекс популярности для сортировки */
  popularity: number;
  /** Услуга, в рамках которой мы устанавливаем эту деталь */
  serviceSlug?: string;
}

export const productCategories: { id: ProductCategoryId; label: string }[] = [
  { id: "oils", label: "Масла и жидкости" },
  { id: "brakes", label: "Тормозная система" },
  { id: "filters", label: "Фильтры" },
  { id: "ignition", label: "Зажигание и электрика" },
  { id: "suspension", label: "Подвеска" },
  { id: "tires", label: "Шины" },
  { id: "light", label: "Свет и щётки" },
];

export const stockLabels: Record<StockStatus, string> = {
  "in-stock": "В наличии",
  order: "Под заказ, 1–3 дня",
};

const toyota: Compatibility = { make: "Toyota", models: ["Camry", "Corolla", "RAV4"] };
const vw: Compatibility = { make: "Volkswagen", models: ["Polo", "Golf", "Tiguan", "Passat"] };
const skoda: Compatibility = { make: "Skoda", models: ["Octavia", "Rapid", "Kodiaq"] };
const kia: Compatibility = { make: "Kia", models: ["Rio", "Ceed", "Sportage"] };
const hyundai: Compatibility = { make: "Hyundai", models: ["Solaris", "Creta", "Tucson"] };
const lada: Compatibility = { make: "Lada", models: ["Vesta", "Granta", "Largus"] };
const nissan: Compatibility = { make: "Nissan", models: ["Qashqai", "X-Trail", "Almera"] };
const renault: Compatibility = { make: "Renault", models: ["Logan", "Duster", "Sandero"] };

const img = (name: string) => `/images/products/${name}.jpg`;

export const products: Product[] = [
  {
    slug: "castrol-edge-5w30-4l",
    name: "Моторное масло Castrol EDGE 5W-30, 4 л",
    brand: "Castrol",
    category: "oils",
    price: 5490,
    oldPrice: 6190,
    stock: "in-stock",
    sku: "ML-OIL-0001",
    image: img("oil"),
    short: "Синтетическое масло для современных бензиновых и дизельных двигателей.",
    description:
      "Полностью синтетическое моторное масло с технологией, повышающей прочность масляной плёнки. Подходит для большинства современных двигателей с допусками VW 504/507, BMW LL-04 и MB 229.51. Обеспечивает чистоту двигателя и стабильную работу при холодном пуске.",
    specs: [
      { label: "Вязкость", value: "5W-30" },
      { label: "Тип", value: "Синтетическое" },
      { label: "Объём", value: "4 л" },
      { label: "Допуски", value: "VW 504.00/507.00, ACEA C3" },
    ],
    compatibility: [toyota, vw, skoda, kia, hyundai, nissan],
    popularity: 98,
    serviceSlug: "oil-change",
  },
  {
    slug: "mobil-super-3000-5w40-4l",
    name: "Моторное масло Mobil Super 3000 X1 5W-40, 4 л",
    brand: "Mobil",
    category: "oils",
    price: 4690,
    stock: "in-stock",
    sku: "ML-OIL-0002",
    image: img("oil"),
    short: "Универсальное синтетическое масло для бензиновых и дизельных моторов.",
    description:
      "Универсальное синтетическое масло с хорошей защитой от износа и стабильной вязкостью на высоких оборотах. Выбор для автомобилей с большим пробегом и активным городским режимом эксплуатации.",
    specs: [
      { label: "Вязкость", value: "5W-40" },
      { label: "Тип", value: "Синтетическое" },
      { label: "Объём", value: "4 л" },
      { label: "Допуски", value: "API SN/CF, ACEA A3/B4" },
    ],
    compatibility: [vw, skoda, kia, hyundai, lada, renault],
    popularity: 90,
    serviceSlug: "oil-change",
  },
  {
    slug: "liqui-moly-top-tec-4200-5w30-5l",
    name: "Моторное масло Liqui Moly Top Tec 4200 5W-30, 5 л",
    brand: "Liqui Moly",
    category: "oils",
    price: 7990,
    stock: "order",
    sku: "ML-OIL-0003",
    image: img("oil"),
    short: "НС-синтетика с увеличенным интервалом замены для двигателей Long Life.",
    description:
      "Масло для современных двигателей с системами нейтрализации отработавших газов и сажевыми фильтрами. Допуск Volkswagen 504.00/507.00 делает его одним из самых востребованных для автомобилей концерна VAG.",
    specs: [
      { label: "Вязкость", value: "5W-30" },
      { label: "Тип", value: "НС-синтетическое" },
      { label: "Объём", value: "5 л" },
      { label: "Допуски", value: "VW 504.00/507.00, ACEA C3" },
    ],
    compatibility: [vw, skoda],
    popularity: 74,
    serviceSlug: "oil-change",
  },
  {
    slug: "antifreeze-g12-5kg",
    name: "Антифриз G12+ готовый красный, 5 кг",
    brand: "Sintec",
    category: "oils",
    price: 1190,
    stock: "in-stock",
    sku: "ML-FLD-0004",
    image: img("oil"),
    short: "Готовая к применению охлаждающая жидкость с защитой от коррозии до −40 °C.",
    description:
      "Карбоксилатный антифриз, который не требует разбавления. Защищает систему охлаждения от коррозии и образования накипи, не вызывает вспенивания, совместим с большинством жидкостей класса G12.",
    specs: [
      { label: "Класс", value: "G12+" },
      { label: "Цвет", value: "Красный" },
      { label: "Вес", value: "5 кг" },
      { label: "Температура замерзания", value: "−40 °C" },
    ],
    universal: true,
    compatibility: [],
    popularity: 61,
    serviceSlug: "scheduled-maintenance",
  },
  {
    slug: "brembo-brake-pads-front-camry",
    name: "Тормозные колодки передние Brembo P 83 140",
    brand: "Brembo",
    category: "brakes",
    price: 5290,
    stock: "in-stock",
    sku: "ML-BRK-0005",
    image: img("brakes"),
    short: "Передние дисковые колодки с низким уровнем пыли и шума.",
    description:
      "Колодки с керамической фрикционной смесью, которые обеспечивают стабильный тормозной момент при любой температуре. Комплект на одну ось с датчиком износа и крепёжными элементами.",
    specs: [
      { label: "Ось", value: "Передняя" },
      { label: "Материал", value: "Керамика" },
      { label: "Датчик износа", value: "Есть" },
      { label: "Комплект", value: "4 колодки + крепёж" },
    ],
    compatibility: [toyota, nissan],
    popularity: 93,
    serviceSlug: "brake-repair",
  },
  {
    slug: "trw-brake-pads-front-polo",
    name: "Тормозные колодки передние TRW GDB1550",
    brand: "TRW",
    category: "brakes",
    price: 2890,
    oldPrice: 3290,
    stock: "in-stock",
    sku: "ML-BRK-0006",
    image: img("brakes"),
    short: "Надёжный комплект колодок для популярных автомобилей концерна VAG.",
    description:
      "Передние колодки с оптимальным балансом цены и качества. Подходят для городской эксплуатации, обеспечивают уверенное торможение и спокойную педаль.",
    specs: [
      { label: "Ось", value: "Передняя" },
      { label: "Материал", value: "Полуметалл" },
      { label: "Датчик износа", value: "Подготовлен для датчика" },
      { label: "Комплект", value: "4 колодки" },
    ],
    compatibility: [vw, skoda],
    popularity: 87,
    serviceSlug: "brake-repair",
  },
  {
    slug: "ate-brake-discs-front-rio",
    name: "Тормозные диски передние ATE 24.0122, пара",
    brand: "ATE",
    category: "brakes",
    price: 6490,
    stock: "order",
    sku: "ML-BRK-0007",
    image: img("brakes"),
    short: "Вентилируемые диски с антикоррозионным покрытием.",
    description:
      "Вентилируемые передние диски с защитным покрытием Coat, которое сохраняет поверхность от коррозии при хранении и значительно упрощает притирку колодок. Продаются парой.",
    specs: [
      { label: "Тип", value: "Вентилируемые" },
      { label: "Диаметр", value: "280 мм" },
      { label: "Толщина", value: "22 мм" },
      { label: "Количество", value: "2 шт." },
    ],
    compatibility: [kia, hyundai],
    popularity: 68,
    serviceSlug: "brake-repair",
  },
  {
    slug: "brake-fluid-dot4-1l",
    name: "Тормозная жидкость DOT 4, 1 л",
    brand: "Bosch",
    category: "brakes",
    price: 690,
    stock: "in-stock",
    sku: "ML-BRK-0008",
    image: img("brakes"),
    short: "Тормозная жидкость с высокой температурой кипения для систем с ABS.",
    description:
      "Гликолевая жидкость класса DOT 4 для гидравлических тормозных систем и приводов сцепления. Меняется раз в два года независимо от пробега: жидкость впитывает влагу и теряет свойства.",
    specs: [
      { label: "Класс", value: "DOT 4" },
      { label: "Температура кипения", value: "265 °C (сухая)" },
      { label: "Объём", value: "1 л" },
      { label: "Совместимость с ABS", value: "Да" },
    ],
    universal: true,
    compatibility: [],
    popularity: 72,
    serviceSlug: "brake-repair",
  },
  {
    slug: "mann-oil-filter-w7008",
    name: "Масляный фильтр MANN-FILTER W 712/95",
    brand: "Mann-Filter",
    category: "filters",
    price: 590,
    stock: "in-stock",
    sku: "ML-FLT-0009",
    image: img("filters"),
    short: "Накручиваемый масляный фильтр с противодренажным клапаном.",
    description:
      "Масляный фильтр с высокой степенью очистки и обратным клапаном, который предотвращает слив масла при остановке двигателя. Рекомендуется менять вместе с маслом при каждом ТО.",
    specs: [
      { label: "Тип", value: "Накручиваемый" },
      { label: "Высота", value: "79 мм" },
      { label: "Резьба", value: "3/4-16 UNF" },
      { label: "Обратный клапан", value: "Есть" },
    ],
    compatibility: [vw, skoda, nissan, renault],
    popularity: 85,
    serviceSlug: "oil-change",
  },
  {
    slug: "bosch-air-filter-camry",
    name: "Воздушный фильтр Bosch S 0 000",
    brand: "Bosch",
    category: "filters",
    price: 1190,
    stock: "in-stock",
    sku: "ML-FLT-0010",
    image: img("filters"),
    short: "Фильтр двигателя с повышенной пылеёмкостью и точной посадкой в корпусе.",
    description:
      "Воздушный фильтр с многослойным фильтрующим материалом, который задерживает мелкую пыль и обеспечивает стабильный поток воздуха. Меняется каждые 15 000–20 000 км.",
    specs: [
      { label: "Тип", value: "Панельный" },
      { label: "Длина", value: "271 мм" },
      { label: "Ширина", value: "205 мм" },
      { label: "Высота", value: "55 мм" },
    ],
    compatibility: [toyota, kia, hyundai],
    popularity: 70,
    serviceSlug: "scheduled-maintenance",
  },
  {
    slug: "mann-cabin-filter-carbon",
    name: "Салонный фильтр угольный MANN-FILTER CUK 2939",
    brand: "Mann-Filter",
    category: "filters",
    price: 1290,
    stock: "in-stock",
    sku: "ML-FLT-0011",
    image: img("filters"),
    short: "Угольный фильтр, который задерживает пыль, пыльцу и неприятные запахи.",
    description:
      "Трёхслойный салонный фильтр с активированным углём очищает воздух от мелких частиц, аллергенов и выхлопных газов. Менять рекомендуем раз в год или каждые 15 000 км.",
    specs: [
      { label: "Тип", value: "Угольный" },
      { label: "Длина", value: "290 мм" },
      { label: "Ширина", value: "182 мм" },
      { label: "Высота", value: "30 мм" },
    ],
    compatibility: [vw, skoda, toyota, lada],
    popularity: 80,
    serviceSlug: "scheduled-maintenance",
  },
  {
    slug: "knecht-fuel-filter-diesel",
    name: "Топливный фильтр KNECHT KC 63",
    brand: "Knecht",
    category: "filters",
    price: 1890,
    stock: "order",
    sku: "ML-FLT-0012",
    image: img("filters"),
    short: "Фильтр тонкой очистки топлива для дизельных двигателей.",
    description:
      "Топливный фильтр, который защищает систему впрыска от воды и мелких примесей. Рекомендуем заменять раз в 30 000 км, чтобы продлить ресурс форсунок и ТНВД.",
    specs: [
      { label: "Тип", value: "Для дизеля" },
      { label: "Высота", value: "159 мм" },
      { label: "Диаметр", value: "80 мм" },
      { label: "Датчик воды", value: "Есть" },
    ],
    compatibility: [vw, skoda, nissan, renault],
    popularity: 45,
    serviceSlug: "scheduled-maintenance",
  },
  {
    slug: "ngk-iridium-spark-plugs-set",
    name: "Свечи зажигания NGK Iridium IX, комплект 4 шт.",
    brand: "NGK",
    category: "ignition",
    price: 3990,
    oldPrice: 4590,
    stock: "in-stock",
    sku: "ML-IGN-0013",
    image: img("spark-plugs"),
    short: "Иридиевые свечи с ресурсом до 100 000 км и стабильной искрой.",
    description:
      "Иридиевые свечи зажигания с тонким центральным электродом: облегчают пуск, снижают расход топлива и обеспечивают ровную работу двигателя. Комплект из четырёх свечей.",
    specs: [
      { label: "Электрод", value: "Иридий" },
      { label: "Резьба", value: "M14 × 1,25" },
      { label: "Ресурс", value: "до 100 000 км" },
      { label: "Комплект", value: "4 шт." },
    ],
    compatibility: [toyota, kia, hyundai, nissan],
    popularity: 83,
    serviceSlug: "scheduled-maintenance",
  },
  {
    slug: "denso-spark-plugs-vag",
    name: "Свечи зажигания Denso Iridium TT, комплект 4 шт.",
    brand: "Denso",
    category: "ignition",
    price: 4390,
    stock: "in-stock",
    sku: "ML-IGN-0014",
    image: img("spark-plugs"),
    short: "Свечи с тонким электродом для отзывчивого двигателя и экономичного расхода.",
    description:
      "Свечи зажигания с иридиевым электродом диаметром 0,4 мм и платиновым боковым электродом. Лучшая искра при меньшем напряжении, стабильная работа в холод.",
    specs: [
      { label: "Электрод", value: "Иридий + платина" },
      { label: "Резьба", value: "M12 × 1,25" },
      { label: "Ресурс", value: "до 120 000 км" },
      { label: "Комплект", value: "4 шт." },
    ],
    compatibility: [vw, skoda, renault],
    popularity: 66,
    serviceSlug: "scheduled-maintenance",
  },
  {
    slug: "varta-blue-dynamic-60ah",
    name: "Аккумулятор Varta Blue Dynamic 60 А·ч",
    brand: "Varta",
    category: "ignition",
    price: 8990,
    stock: "in-stock",
    sku: "ML-BAT-0015",
    image: img("battery"),
    short: "Стартёрный аккумулятор 60 А·ч с пусковым током 540 А.",
    description:
      "Необслуживаемая аккумуляторная батарея с технологией PowerFrame, которая обеспечивает уверенный холодный пуск. Установим и сдадим старую батарею на утилизацию бесплатно.",
    specs: [
      { label: "Ёмкость", value: "60 А·ч" },
      { label: "Пусковой ток", value: "540 А" },
      { label: "Полярность", value: "Обратная (R+)" },
      { label: "Размеры", value: "242 × 175 × 190 мм" },
    ],
    compatibility: [toyota, kia, hyundai, nissan, lada],
    popularity: 91,
    serviceSlug: "auto-electrics",
  },
  {
    slug: "bosch-s4-battery-74ah",
    name: "Аккумулятор Bosch S4 74 А·ч",
    brand: "Bosch",
    category: "ignition",
    price: 10490,
    stock: "order",
    sku: "ML-BAT-0016",
    image: img("battery"),
    short: "Аккумулятор повышенной ёмкости для автомобилей с большим числом потребителей.",
    description:
      "Ёмкий стартёрный аккумулятор для кроссоверов и автомобилей с климатом, подогревами и мультимедиа. Устойчив к глубоким разрядам, хорошо держит заряд в мороз.",
    specs: [
      { label: "Ёмкость", value: "74 А·ч" },
      { label: "Пусковой ток", value: "680 А" },
      { label: "Полярность", value: "Обратная (R+)" },
      { label: "Размеры", value: "278 × 175 × 190 мм" },
    ],
    compatibility: [toyota, vw, skoda, nissan],
    popularity: 63,
    serviceSlug: "auto-electrics",
  },
  {
    slug: "sachs-shock-absorber-front",
    name: "Амортизатор передний Sachs 314 888, газомасляный",
    brand: "Sachs",
    category: "suspension",
    price: 6290,
    stock: "in-stock",
    sku: "ML-SUS-0017",
    image: img("shock"),
    short: "Газомасляный амортизатор для комфортной и устойчивой езды.",
    description:
      "Передний газомасляный амортизатор двухтрубной конструкции: мягко отрабатывает мелкие неровности и обеспечивает управляемость на скорости. Меняется парой на оси.",
    specs: [
      { label: "Тип", value: "Газомасляный, двухтрубный" },
      { label: "Установка", value: "Передний" },
      { label: "Сторона", value: "Левый/правый" },
      { label: "Количество", value: "1 шт." },
    ],
    compatibility: [vw, skoda],
    popularity: 77,
    serviceSlug: "suspension-service",
  },
  {
    slug: "kyb-excel-g-rear-solaris",
    name: "Амортизатор задний KYB Excel-G 343 456",
    brand: "KYB",
    category: "suspension",
    price: 3890,
    stock: "in-stock",
    sku: "ML-SUS-0018",
    image: img("shock"),
    short: "Задний газомасляный амортизатор — оригинальная комплектация многих моделей.",
    description:
      "Амортизатор KYB поставляется на конвейер многих производителей. Обеспечивает привычное для автомобиля поведение и хорошо подходит для эксплуатации на российских дорогах.",
    specs: [
      { label: "Тип", value: "Газомасляный" },
      { label: "Установка", value: "Задний" },
      { label: "Сторона", value: "Левый/правый" },
      { label: "Количество", value: "1 шт." },
    ],
    compatibility: [kia, hyundai, lada, renault],
    popularity: 69,
    serviceSlug: "suspension-service",
  },
  {
    slug: "lemforder-ball-joint",
    name: "Шаровая опора Lemförder 27 034 01",
    brand: "Lemförder",
    category: "suspension",
    price: 2490,
    stock: "order",
    sku: "ML-SUS-0019",
    image: img("shock"),
    short: "Шаровая опора нижнего рычага с усиленным пыльником.",
    description:
      "Шаровая опора в оригинальном качестве: закалённый палец, надёжный пыльник и смазка на весь срок службы. Менять рекомендуется парой, одновременно с развал-схождением.",
    specs: [
      { label: "Установка", value: "Передняя, нижний рычаг" },
      { label: "Материал пальца", value: "Закалённая сталь" },
      { label: "Пыльник", value: "В комплекте" },
      { label: "Количество", value: "1 шт." },
    ],
    compatibility: [vw, skoda, nissan],
    popularity: 52,
    serviceSlug: "suspension-service",
  },
  {
    slug: "michelin-primacy-4-205-55-r16",
    name: "Шина летняя Michelin Primacy 4 205/55 R16 91V",
    brand: "Michelin",
    category: "tires",
    price: 8790,
    stock: "in-stock",
    sku: "ML-TIR-0020",
    image: img("tire"),
    short: "Летняя шина с коротким тормозным путём на мокрой дороге и долгим ресурсом.",
    description:
      "Шина для комфортной езды с уверенным сцеплением на мокрой и сухой дороге. Стоимость указана за одну шину. Установка и балансировка — в нашем шиномонтаже.",
    specs: [
      { label: "Типоразмер", value: "205/55 R16" },
      { label: "Индекс", value: "91V" },
      { label: "Сезон", value: "Лето" },
      { label: "Цена", value: "за 1 шину" },
    ],
    compatibility: [vw, skoda, kia, hyundai, toyota],
    popularity: 86,
    serviceSlug: "tire-service",
  },
  {
    slug: "nokian-hakkapeliitta-r10-215-60-r16",
    name: "Шина зимняя Nokian Hakkapeliitta R5 215/60 R16 99R",
    brand: "Nokian",
    category: "tires",
    price: 9290,
    stock: "order",
    sku: "ML-TIR-0021",
    image: img("tire"),
    short: "Зимняя нешипованная шина для снега, льда и мокрого асфальта.",
    description:
      "Скандинавская зимняя шина с универсальным протектором. Уверенные старт и торможение на снегу, предсказуемое поведение на мокрой дороге. Цена за одну шину.",
    specs: [
      { label: "Типоразмер", value: "215/60 R16" },
      { label: "Индекс", value: "99R" },
      { label: "Сезон", value: "Зима, нешипованная" },
      { label: "Цена", value: "за 1 шину" },
    ],
    compatibility: [toyota, nissan, kia],
    popularity: 79,
    serviceSlug: "tire-service",
  },
  {
    slug: "hankook-ventus-prime-3-215-55-r17",
    name: "Шина летняя Hankook Ventus Prime 3 215/55 R17 94V",
    brand: "Hankook",
    category: "tires",
    price: 6890,
    oldPrice: 7490,
    stock: "in-stock",
    sku: "ML-TIR-0022",
    image: img("tire"),
    short: "Комфортная летняя шина с низким уровнем шума и хорошей управляемостью.",
    description:
      "Шина для городской езды и трассы: тихая, плавная и предсказуемая. Хороший баланс цены и качества. Цена указана за одну шину.",
    specs: [
      { label: "Типоразмер", value: "215/55 R17" },
      { label: "Индекс", value: "94V" },
      { label: "Сезон", value: "Лето" },
      { label: "Цена", value: "за 1 шину" },
    ],
    compatibility: [toyota, nissan, hyundai, kia],
    popularity: 75,
    serviceSlug: "tire-service",
  },
  {
    slug: "bosch-aerotwin-wipers",
    name: "Щётки стеклоочистителя Bosch Aerotwin, комплект",
    brand: "Bosch",
    category: "light",
    price: 2190,
    stock: "in-stock",
    sku: "ML-LGT-0023",
    image: img("wipers"),
    short: "Бескаркасные щётки с равномерным прижимом и тихой работой.",
    description:
      "Бескаркасные щётки с гибким профилем плотно прилегают к стеклу в любую погоду. Комплект из двух щёток, длина подбирается по автомобилю: мы подберём нужный размер.",
    specs: [
      { label: "Тип", value: "Бескаркасные" },
      { label: "Комплект", value: "2 шт." },
      { label: "Длина", value: "600/450 мм" },
      { label: "Адаптеры", value: "В комплекте" },
    ],
    compatibility: [toyota, vw, skoda, kia, hyundai],
    popularity: 71,
  },
  {
    slug: "philips-h7-racingvision",
    name: "Лампа галогенная Philips H7 RacingVision +150 %, 2 шт.",
    brand: "Philips",
    category: "light",
    price: 1790,
    stock: "in-stock",
    sku: "ML-LGT-0024",
    image: img("wipers"),
    short: "Галогенные лампы с более ярким светом и белым оттенком.",
    description:
      "Лампы H7 с увеличенной яркостью и дальностью освещения: на 150 % больше света на дороге по сравнению со стандартными. Комплект из двух ламп.",
    specs: [
      { label: "Цоколь", value: "H7" },
      { label: "Напряжение", value: "12 В" },
      { label: "Мощность", value: "55 Вт" },
      { label: "Комплект", value: "2 шт." },
    ],
    universal: true,
    compatibility: [],
    popularity: 64,
    serviceSlug: "auto-electrics",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductCategoryLabel(id: ProductCategoryId): string {
  return productCategories.find((c) => c.id === id)?.label ?? id;
}

export const productBrands: string[] = [...new Set(products.map((p) => p.brand))].sort((a, b) =>
  a.localeCompare(b, "ru"),
);

/** Список «марка → модели» по демонстрационным данным совместимости */
export const carCatalog: Compatibility[] = (() => {
  const map = new Map<string, Set<string>>();
  for (const p of products) {
    for (const c of p.compatibility) {
      const set = map.get(c.make) ?? new Set<string>();
      c.models.forEach((m) => set.add(m));
      map.set(c.make, set);
    }
  }
  return [...map.entries()]
    .map(([make, models]) => ({ make, models: [...models].sort() }))
    .sort((a, b) => a.make.localeCompare(b.make));
})();

export function isCompatible(product: Product, make: string, model: string): boolean {
  if (!make) return true;
  if (product.universal) return true;
  const entry = product.compatibility.find((c) => c.make === make);
  if (!entry) return false;
  return !model || entry.models.includes(model);
}
