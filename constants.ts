import { Scene } from './types';

export const PROJECTS: Scene[] = [
  {
    id: "01",
    title: "Scene 01 — Analysis: Concert Direction",
    category: "Archive / Analysis",
    sceneType: "experience",
    imageUrl: "https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=2670&auto=format&fit=crop",
    performance: "SEVENTEEN 'FOLLOW' & TXT 'ACT: SWEET MIRAGE'",
    artist: "PLEDIS / BIGHIT MUSIC",
    atmosphere: "꿈결 같은 숲의 향기와 수만 마리의 은빛 나비가 공존하는 판타지적 공간.",
    setStructure: "TXT의 '매직 트레인' 실물 기믹과 SEVENTEEN의 조명 브릿지. 무대와 객석의 경계를 허무는 기술.",
    lighting: "세븐틴 도겸/승관 파트의 '키네틱 나비 조명': 수백 개의 조명 소자가 나비의 날갯짓처럼 동기화되어 하강.",
    immersionPoints: "TXT 공연장의 '고유 향기(Scent)': 관객이 공연장에 발을 들이는 순간부터 '매직 아일랜드'의 일부가 됨.",
    impressiveScenes: "수만 마리의 빛의 나비가 관객의 머리 위로 쏟아져 내리며 공연장의 공기 자체를 바꾸던 순간.",
    regrets: "대규모 연출일수록 조명과 영상의 채도 충돌이 발생할 수 있음. 블랙 밸런스 조절이 더 정교해야 함.",
    myProposal: "나비 조명의 움직임에 맞춰 관객의 응원봉(라이트스틱)을 개별 매핑하여, 공연장 전체가 하나의 나비 군집처럼 보기에 연출 제안."
  },
  {
    id: "02",
    title: "Scene 02 — Stage Concepts",
    category: "Concept / Idea",
    sceneType: "concept",
    imageUrl: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=2669&auto=format&fit=crop",
    description: "도시의 공허함과 부유하는 영혼들을 위한 수직 공간 구상.",
    spatialIdea: "투명한 아크릴판을 겹겹이 쌓아 올려 굴절되는 공간을 만듦. 레이어의 깊이감을 통해 도시의 단면을 표현.",
    lightingIdea: "바닥에서 솟아오르는 네온 조명과 미선형적인 광선 배치.",
    flowPlan: "인물들의 동선이 서로 교차하지 않고 평행하게 유지되도록 설계하여 고독을 강조.",
    tools: "Hand Sketch, SketchUp, Digital Collage"
  },
  {
    id: "03",
    title: "Scene 03 — Re-Directing",
    category: "Re-Direct / Analysis",
    sceneType: "redirecting",
    imageUrl: "https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=2670&auto=format&fit=crop",
    originalIntro: "고전 비극의 현대적 재해석 공연.",
    originalFeatures: "상징적인 오브제(거대한 문)를 중심으로 한 고정형 무대.",
    issues: "무대 이동이 정적이라 극의 템포감이 떨어지고, 인물 간의 갈등이 공간적으로 드러나지 않음.",
    newConcept: "순환하는 무대 (Circular Stage). 시간의 흐름과 운명의 굴레를 시각화.",
    setChanges: "고정된 문 대신 원형으로 회전하는 가변형 벽체를 설치.",
    lightingFlowChanges: "인물의 전진과 후퇴에 따라 조점의 강도를 극명하게 대비시킴.",
    intent: "운명을 피하려 할수록 제자리로 돌아오는 인물의 비극성을 공간의 회전으로 표현.",
    comparison: {
      before: "정적이고 수동적인 관찰자 중심의 무대",
      after: "능동적이고 입체적인 공간의 흐름이 있는 무대"
    }
  },
  {
    id: "04",
    title: "Scene 04 — Direction Notes",
    category: "Philosophy / Note",
    sceneType: "notes",
    imageUrl: "https://images.unsplash.com/photo-1510511459019-5dee99c47f27?q=80&w=2670&auto=format&fit=crop",
    style: "미니멀리즘과 상징주의의 접점. 차가운 기술과 뜨거운 인간의 호흡이 만나는 지점.",
    keyElements: "조명의 온도감, 공간의 여백, 소리의 질감.",
    lightingThoughts: "조명은 또 다른 배우다. 보이지 않는 것을 보이게 하고, 보이는 것을 숨기는 마법.",
    immersionThoughts: "관객은 보는 사람이 아니라 체험하는 사람이어야 한다. 오감을 자극하는 공간 설계.",
    stageDefinition: "무대는 삶의 파편들이 가장 순수하게 정제되어 나타나는 현미경적인 공간.",
    influences: "Robert Wilson의 공간미학, 르네 마그리트의 초현실주의."
  }
];
