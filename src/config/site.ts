/**
 * Единый конфигурационный файл сайта.
 * Название, контакты, адрес, график работы и ссылки на соцсети меняются только здесь.
 */

export interface WorkingHoursGroup {
  /** Подпись для вывода на сайте */
  label: string;
  /** Дни недели: 0 — воскресенье, 1 — понедельник … 6 — суббота */
  days: number[];
  open: string;
  close: string;
}

export const siteConfig = {
  name: "MOTORLAB",
  legalName: "ООО «Моторлаб»",
  tagline: "Автосервис полного цикла",
  description:
    "MOTORLAB — автосервис в Москве: компьютерная диагностика, ТО, ремонт тормозов и подвески, шиномонтаж, автозапчасти и расходники. Онлайн-запись и гарантия на работы до 12 месяцев.",
  url: "https://motorlab.example",
  locale: "ru_RU",
  /** Часовой пояс сервиса — по нему считаются доступные даты и время записи */
  timezone: "Europe/Moscow",

  phone: {
    display: "+7 (495) 123-45-67",
    href: "tel:+74951234567",
    digits: "74951234567",
  },
  email: "info@motorlab.example",

  address: {
    city: "Москва",
    street: "ул. Автозаводская, 18, стр. 2",
    full: "г. Москва, ул. Автозаводская, 18, стр. 2",
    note: "Въезд со двора, вывеска MOTORLAB над воротами №3",
    coordinates: { lat: 55.7077, lon: 37.6563 },
  },

  hours: [
    { label: "Пн–Пт", days: [1, 2, 3, 4, 5], open: "09:00", close: "20:00" },
    { label: "Сб", days: [6], open: "10:00", close: "18:00" },
    { label: "Вс", days: [0], open: "10:00", close: "16:00" },
  ] satisfies WorkingHoursGroup[],

  messengers: {
    telegram: "https://t.me/motorlab_demo",
    whatsapp: "https://wa.me/74951234567",
    max: "https://max.ru/motorlab_demo",
  },

  social: {
    vk: "https://vk.com/motorlab_demo",
    youtube: "https://www.youtube.com/@motorlab_demo",
  },

  maps: {
    open: "https://yandex.ru/maps/?pt=37.6563,55.7077&z=16&l=map",
    route: "https://yandex.ru/maps/?rtext=~55.7077,37.6563&rtt=auto",
  },

  directions: [
    {
      title: "На метро",
      text: "Станция «Автозаводская», выход к ул. Автозаводской. Пешком 7 минут: пройдите мимо АЗС и поверните во двор у жёлтого здания.",
    },
    {
      title: "На автомобиле",
      text: "Со стороны Третьего транспортного кольца съезд на ул. Автозаводскую, через 400 м поворот направо во двор. Въезд к воротам №3, бесплатная парковка для клиентов.",
    },
    {
      title: "Такси и каршеринг",
      text: "Укажите адрес «Автозаводская, 18, стр. 2». Мы можем встретить вас у ворот и сразу принять автомобиль.",
    },
  ],
} as const;

export const navLinks = [
  { href: "/services", label: "Услуги" },
  { href: "/catalog", label: "Автозапчасти" },
  { href: "/about", label: "О компании" },
  { href: "/blog", label: "Блог" },
  { href: "/contacts", label: "Контакты" },
] as const;

export function formatHoursLine(group: WorkingHoursGroup): string {
  return `${group.open}–${group.close}`;
}
