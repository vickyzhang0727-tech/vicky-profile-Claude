import { link } from './url';

export const sections = {
  books: { title: '书籍推荐专栏', sub: '读过、反复翻过、想送给朋友的书。', parent: { label: '爱好', href: link('interests') }, folio: '31', hasIndex: true },
  citywalk: { title: '北京 Citywalk & 咖啡攻略', sub: '一条路线、几家咖啡店，慢慢走。', parent: { label: '爱好', href: link('interests') }, folio: '32', hasIndex: true },
  travel: { title: '旅行攻略', sub: '去过的地方，附上图片和清单。', parent: { label: '爱好', href: link('interests') }, folio: '33', hasIndex: true },
  'career-notes': { title: '关于实习工作的思考', sub: '把实习里的困惑和收获写下来。', parent: { label: '职业', href: link('career') }, folio: '21', hasIndex: true },
  doing: { title: 'Doing', sub: '', parent: { label: 'Doing', href: link('doing') }, folio: '51', hasIndex: false },
} as const;
export type Key = keyof typeof sections;
