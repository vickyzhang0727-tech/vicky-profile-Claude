// 统一处理 base（GitHub Pages 子路径），所有内部链接/静态资源都走这里
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** 页面链接：link('about') => /vicky-profile/about/ */
export const link = (path = '') => {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `${base}/${clean}/` : `${base}/`;
};

/** public/ 下的静态资源：asset('/images/a.svg') => /vicky-profile/images/a.svg */
export const asset = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${base}/${path.replace(/^\/+/, '')}`;

export const fmtDate = (d: Date) =>
  `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
