export const CATEGORIES = [
  'Электроника',
  'Недвижимость',
  'Транспорт',
  'Работа',
  'Услуги',
  'Животные',
  'Мода',
  'Детское',
] as const;

export const categoryToId = (name: string) => CATEGORIES.indexOf(name as any);

export const idToCategory = (id: number) => CATEGORIES[id];
