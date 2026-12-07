export const promptsProjectId = 'useful-prompts';

export const thematicDirections = [
  {
    id: 'personal-ai-infrastructure',
    ru: 'Personal AI Infrastructure — персональная ИИ-инфраструктура',
    en: 'Personal AI Infrastructure',
    summary_ru: 'Локальные контуры управления, жизненный цикл сервисов и протокол человеческой деятельности.',
    summary_en: 'Local control planes, service lifecycles, and the Human Activity Protocol.',
    ids: ['pai', 'albert', 'desktools', 'convert', 'archiveguard', 'drivecopy'],
  },
  {
    id: 'human-ai-interaction',
    ru: 'Human–AI Interaction — взаимодействие человека и ИИ',
    en: 'Human–AI Interaction',
    summary_ru: 'Среды, где ИИ помогает собирать сведения и проверять гипотезы, а понимание и решения остаются за человеком.',
    summary_en: 'Environments where AI assists with retrieval and checks while understanding and decisions stay human.',
    ids: ['papanda'],
  },
  {
    id: 'learning-scientific-discovery',
    ru: 'Learning & Scientific Discovery — обучение и научные открытия',
    en: 'Learning & Scientific Discovery',
    summary_ru: 'Моделирование, научные эксперименты за эпистемическим файрволом, разбор формул и языков.',
    summary_en: 'Simulation studios, scientific discovery behind epistemic firewalls, formula graphs, and language learning.',
    ids: ['worldlab-laboratory', 'school-of-discovery-heureka', 'mathematical-parser', 'papanda-languages', 'reader', 'russian-language-engine'],
  },
  {
    id: 'professional-workspaces',
    ru: 'Professional Workspaces — профессиональные рабочие среды',
    en: 'Professional Workspaces',
    summary_ru: 'Интеграция ИИ в существующие профессиональные процессы с сохранением приватности и контроля.',
    summary_en: 'Integrating AI into established professional workflows with privacy gates and human control.',
    ids: ['serpilis', 'personal-time-management'],
  },
  {
    id: 'creative-multimodal-interfaces',
    ru: 'Creative & Multimodal Interfaces — творческие и мультимодальные интерфейсы',
    en: 'Creative & Multimodal Interfaces',
    summary_ru: 'Режиссура 3D/2D-комиксов, работа со звуком, музыкой и визуальными интерфейсами.',
    summary_en: '3D/2D comic direction, audio/video workflows, music analytics, and visual interfaces.',
    ids: ['comic-director', 'podcast-sound-lab', 'musiclab', 'korinis'],
  },
  {
    id: 'ai-research-governance',
    ru: 'AI Research & Governance — исследования ИИ и управление границами',
    en: 'AI Research & Governance',
    summary_ru: 'Fail-closed шлюзы квот и приватности, диалектические алгоритмы и протоколы работы с ИИ.',
    summary_en: 'Fail-closed LLM quota and privacy gateways, dialectical algorithms, and AI protocols.',
    ids: ['ai-hub', 'dialectic-ai', 'ai-algorithm', 'protocol-ai'],
  },
];

export function projectCatalog(rows) {
  const select = ids => ids.flatMap(id => rows.filter(row => row.id === id));
  const assigned = new Set([promptsProjectId, ...thematicDirections.flatMap(group => group.ids)]);
  const categories = thematicDirections.map(group => ({...group, rows: select(group.ids)})).filter(group => group.rows.length);
  const remaining = rows.filter(row => !assigned.has(row.id));
  if (remaining.length) {
    categories.push({
      id: 'other',
      ru: 'Другие приложения',
      en: 'Other applications',
      summary_ru: '',
      summary_en: '',
      rows: remaining,
    });
  }
  return {
    categories,
    prompts: rows.find(row => row.id === promptsProjectId),
  };
}
