export type SceneType = 'experience' | 'concept' | 'redirecting' | 'notes';

export interface SceneBase {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  sceneType: SceneType;
}

export interface ExperienceScene extends SceneBase {
  sceneType: 'experience';
  performance: string;
  artist: string;
  atmosphere: string;
  setStructure: string;
  lighting: string;
  immersionPoints: string;
  impressiveScenes: string;
  regrets: string;
  myProposal: string;
}

export interface ConceptScene extends SceneBase {
  sceneType: 'concept';
  description: string;
  spatialIdea: string;
  lightingIdea: string;
  flowPlan: string;
  tools: string;
}

export interface RedirectingScene extends SceneBase {
  sceneType: 'redirecting';
  originalIntro: string;
  originalFeatures: string;
  issues: string;
  newConcept: string;
  setChanges: string;
  lightingFlowChanges: string;
  intent: string;
  comparison: {
    before: string;
    after: string;
  };
}

export interface NotesScene extends SceneBase {
  sceneType: 'notes';
  style: string;
  keyElements: string;
  lightingThoughts: string;
  immersionThoughts: string;
  stageDefinition: string;
  influences: string;
}

export type Scene = ExperienceScene | ConceptScene | RedirectingScene | NotesScene;
