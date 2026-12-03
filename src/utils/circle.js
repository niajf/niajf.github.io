// サークル活動のページは 2 枚に分ける。
//   本ページ   (/circle/<slug>/)         … ゲーム開発に活かせることだけを載せ、採用担当が短時間で読めるようにする
//   制作の詳細 (/circle/<slug>/details/) … 制作の流れ・振り返りなど、ゲームに直結しない詳細
// circle.json の sections と spec の要素に "detail": true を付けると、制作の詳細ページ側に載る。
export function splitCircle(circle) {
  const sections = circle.sections ?? [];
  const spec = circle.spec ?? [];
  return {
    summarySections: sections.filter((s) => !s.detail),
    detailSections: sections.filter((s) => s.detail),
    summarySpec: spec.filter((s) => !s.detail),
    hasDetails: sections.some((s) => s.detail) || spec.some((s) => s.detail),
  };
}

export const hasDetailPage = (circle) => splitCircle(circle).hasDetails;
