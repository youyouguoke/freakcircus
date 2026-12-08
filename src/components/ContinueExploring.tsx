import Link from "next/link";
import { localizedPath } from "@/i18n/routes";

interface ExploreItem {
  label: string;
  href: string;
  icon: string;
  description: string;
}

const defaultItems: ExploreItem[] = [
  {
    label: "Characters",
    href: "/characters",
    icon: "🎭",
    description: "Meet every performer in the circus",
  },
  {
    label: "Walkthroughs",
    href: "/walkthroughs",
    icon: "🎮",
    description: "Day-by-day guides for every route",
  },
  {
    label: "Endings",
    href: "/endings",
    icon: "🎪",
    description: "All endings explained with unlock conditions",
  },
  {
    label: "Lore Archive",
    href: "/lore",
    icon: "📖",
    description: "Timeline, symbols, and hidden meanings",
  },
  {
    label: "Theories",
    href: "/theories",
    icon: "🧩",
    description: "Community investigations and fan theories",
  },
  {
    label: "Download",
    href: "/download",
    icon: "⬇️",
    description: "Get the official demo from itch.io",
  },
  {
    label: "Contribute",
    href: "/contribute",
    icon: "✏️",
    description: "Submit theories, corrections, and discoveries",
  },
  {
    label: "Resources",
    href: "/resources",
    icon: "🔗",
    description: "Embeddable charts, social posts, and link assets",
  },
  {
    label: "Day 3 Status",
    href: "/day-3-release-date",
    icon: "📅",
    description: "Official status, roadmap, and timeline for Day 3",
  },
];

/* 本地化字典：label/description 按语言翻译，href 走 localizedPath 映射 */
const I18N: Record<string, { title: string; items: { label: string; description: string }[] }> = {
  ko: {
    title: "계속 탐험하기",
    items: [
      { label: "캐릭터", description: "서커스의 모든 공연자를 만나보세요" },
      { label: "공략", description: "모든 루트의 일차별 공략" },
      { label: "엔딩", description: "모든 엔딩과 해금 조건 해설" },
      { label: "로어 아카이브", description: "연대기, 상징, 숨겨진 의미" },
      { label: "이론", description: "커뮤니티의 조사와 팬 이론" },
      { label: "다운로드", description: "itch.io에서 공식 데모 받기" },
      { label: "기여하기", description: "이론·수정·발견 본문 기고" },
      { label: "리소스", description: "임베드 차트, SNS 문구, 링크 소재" },
      { label: "Day 3 현황", description: "Day 3의 공식 상태와 로드맵" },
    ],
  },
  ja: {
    title: "さらに探索",
    items: [
      { label: "キャラクター", description: "サーカスの芸人たちを知る" },
      { label: "ガイド", description: "全ルートのデイ別攻略" },
      { label: "エンディング", description: "全エンディングと条件の解説" },
      { label: "ロアアーカイブ", description: "年表、シンボル、隠された意味" },
      { label: "理論", description: "コミュニティの調査とファン理論" },
      { label: "ダウンロード", description: "itch.io で公式デモを入手" },
      { label: "コントリビュート", description: "理論・修正・発見を投稿" },
      { label: "リソース", description: "埋め込み図表、投稿文、リンク素材" },
      { label: "Day 3 の状況", description: "Day 3 の公式ステータスとロードマップ" },
    ],
  },
  fr: {
    title: "Continuer l'exploration",
    items: [
      { label: "Personnages", description: "Rencontrez tous les artistes du cirque" },
      { label: "Guides", description: "Solutions jour par jour pour chaque route" },
      { label: "Fins", description: "Toutes les fins et leurs conditions débloquées" },
      { label: "Archive lore", description: "Chronologie, symboles et sens cachés" },
      { label: "Théories", description: "Enquêtes communautaires et théories de fans" },
      { label: "Télécharger", description: "Obtenez la démo officielle sur itch.io" },
      { label: "Contribuer", description: "Soumettez théories, corrections et découvertes" },
      { label: "Ressources", description: "Graphiques intégrables, textes réseaux, liens" },
      { label: "Statut du Day 3", description: "Statut officiel et feuille de route du Day 3" },
    ],
  },
  vi: {
    title: "Khám phá thêm",
    items: [
      { label: "Nhân vật", description: "Gặp gỡ tất cả các nghệ sĩ của rạp xiếc" },
      { label: "Hướng dẫn", description: "Hướng dẫn từng ngày cho mọi tuyến" },
      { label: "Kết thúc", description: "Tất cả các ending và điều kiện mở khóa" },
      { label: "Hồ sơ lore", description: "Niên biểu, biểu tượng và ý nghĩa ẩn" },
      { label: "Thuyết", description: "Điều tra cộng đồng và thuyết của fan" },
      { label: "Tải xuống", description: "Lấy demo chính thức trên itch.io" },
      { label: "Đóng góp", description: "Gửi thuyết, sửa lỗi và phát hiện mới" },
      { label: "Tài nguyên", description: "Đồ thị nhúng, bài đăng mạng xã hội, liên kết" },
      { label: "Tình trạng Day 3", description: "Trạng thái chính thức và lộ trình của Day 3" },
    ],
  },
  zh: {
    title: "继续探索",
    items: [
      { label: "角色", description: "认识马戏团里的每一位表演者" },
      { label: "攻略", description: "每条路线的逐日攻略" },
      { label: "结局", description: "所有结局及解锁条件解析" },
      { label: "世界观档案", description: "时间线、符号与隐藏含义" },
      { label: "推测", description: "社区调查与粉丝理论" },
      { label: "下载", description: "从 itch.io 获取官方 demo" },
      { label: "投稿", description: "提交推测、纠错与新发现" },
      { label: "资源", description: "可嵌入图表、社媒文案与链接素材" },
      { label: "Day 3 动态", description: "Day 3 的官方状态、路线图与时间表" },
    ],
  },
  es: {
    title: "Sigue explorando",
    items: [
      { label: "Personajes", description: "Conoce a cada artista del circo" },
      { label: "Guías", description: "Guías día por día para cada ruta" },
      { label: "Finales", description: "Todos los finales explicados con condiciones" },
      { label: "Archivo de lore", description: "Cronología, símbolos y significados ocultos" },
      { label: "Teorías", description: "Investigaciones y teorías de la comunidad" },
      { label: "Descargar", description: "Consigue la demo oficial en itch.io" },
      { label: "Contribuir", description: "Envía teorías, correcciones y descubrimientos" },
      { label: "Recursos", description: "Gráficos embebibles, posts y enlaces" },
      { label: "Estado del Día 3", description: "Estado oficial, hoja de ruta y cronograma" },
    ],
  },
  ru: {
    title: "Продолжить исследование",
    items: [
      { label: "Персонажи", description: "Познакомьтесь с каждым артистом цирка" },
      { label: "Гайды", description: "Прохождения по дням для каждого рута" },
      { label: "Концовки", description: "Все концовки с условиями получения" },
      { label: "Архив лора", description: "Хронология, символы и скрытые смыслы" },
      { label: "Теории", description: "Расследования и теории сообщества" },
      { label: "Скачать", description: "Официальная демо-версия на itch.io" },
      { label: "Помочь проекту", description: "Пришлите теории, исправления и находки" },
      { label: "Ресурсы", description: "Встраиваемые графики, посты и ссылки" },
      { label: "Статус Дня 3", description: "Официальный статус, роадмап и сроки" },
    ],
  },
  pt: {
    title: "Continue explorando",
    items: [
      { label: "Personagens", description: "Conheça cada artista do circo" },
      { label: "Guias", description: "Guias dia a dia para cada rota" },
      { label: "Finais", description: "Todos os finais explicados com condições" },
      { label: "Arquivo de lore", description: "Cronologia, símbolos e significados ocultos" },
      { label: "Teorias", description: "Investigações e teorias da comunidade" },
      { label: "Baixar", description: "Obtenha a demo oficial no itch.io" },
      { label: "Contribuir", description: "Envie teorias, correções e descobertas" },
      { label: "Recursos", description: "Gráficos incorporáveis, posts e links" },
      { label: "Status do Dia 3", description: "Status oficial, roteiro e cronograma do Dia 3" },
    ],
  },
  de: {
    title: "Weiter erkunden",
    items: [
      { label: "Charaktere", description: "Lernen Sie jeden Künstler des Zirkus kennen" },
      { label: "Walkthroughs", description: "Tages-Guides für jede Route" },
      { label: "Enden", description: "Alle Enden mit Freischaltbedingungen erklärt" },
      { label: "Lore-Archiv", description: "Zeitlinie, Symbole und versteckte Bedeutungen" },
      { label: "Theorien", description: "Community-Ermittlungen und Fan-Theorien" },
      { label: "Herunterladen", description: "Die offizielle Demo von itch.io laden" },
      { label: "Mitwirken", description: "Theorien, Korrekturen und Entdeckungen einreichen" },
      { label: "Ressourcen", description: "Einbettbare Grafiken, Social-Media-Posts und Links" },
      { label: "Status von Tag 3", description: "Offizieller Status, Fahrplan und Zeitplan für Tag 3" },
    ],
  },
};

interface ContinueExploringProps {
  title?: string;
  items?: ExploreItem[];
  lang?: string;
}

export default function ContinueExploring({
  title,
  items,
  lang = "en",
}: ContinueExploringProps) {
  const dict = I18N[lang];
  const resolvedTitle = title ?? dict?.title ?? "Continue Exploring";
  const resolvedItems: ExploreItem[] =
    items ??
    defaultItems.map((item, i) => ({
      ...item,
      href: localizedPath(item.href, lang),
      label: dict?.items[i]?.label ?? item.label,
      description: dict?.items[i]?.description ?? item.description,
    }));

  return (
    <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
          {resolvedTitle}
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {resolvedItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-on-surface-variant text-sm mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
