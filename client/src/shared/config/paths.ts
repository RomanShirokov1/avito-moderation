export const paths = {
  list: '/list',
  item: (id: string | number) => `/item/${id}`,
  stats: '/stats',
} as const;
