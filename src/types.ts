export type TabId = 'metricas' | 'perfis' | 'comentarios' | 'roteiros';

export type GlowColor = 'azul' | 'roxo' | 'verde' | 'vermelho' | 'laranja' | 'ciano';

export type PostKind = 'post' | 'reel';

export interface OwnPost {
  id: string;
  title: string;
  kind: PostKind;
  publishedAt: string;
  views: number;
  likes: number;
  comments: number;
  saves: number;
}

export interface PostDeepAnalysis {
  hook: string;
  spokenOrShown: string;
  structure: string;
  captionRole: string;
  howToReplicate: string;
  originalIdea: string;
}

export interface ProfilePost {
  id: string;
  profileId: string;
  kind: PostKind;
  instagramUrl: string;
  publishedAt: string;
  likes: number;
  comments: number;
  views?: number;
  hook: string;
  title: string;
  script: string;
  captionSummary: string;
  analysis?: PostDeepAnalysis;
}

export interface Profile {
  id: string;
  handle: string;
  name: string;
  avatarUrl?: string;
  badge?: string;
  glow: GlowColor;
  postsCount: number;
  reelsCount: number;
  followers: number;
  following: number;
  updateState?: 'novo' | 'atualizou' | 'visto';
  collectedAt: string;
}

export type CommentCategory =
  | 'palavra-codigo'
  | 'pedido-link'
  | 'pergunta'
  | 'objecao'
  | 'elogio'
  | 'divulgacao';

export interface CommentItem {
  id: string;
  profileId: string;
  postId: string;
  category: CommentCategory;
  text: string;
  read: boolean;
}

export interface AudienceTheme {
  id: string;
  title: string;
  kind: 'tema' | 'pedido' | 'dor' | 'cruzamento';
  summary: string;
  profileHandles: string[];
  originalScript?: string;
}

export interface GoalConfig {
  label: string;
  targetValue: number;
  currentRealValue: number;
  syntheticValue: number;
}

export interface WorkspaceData {
  ownHandle: '@iainfinito';
  ownCollectedAt: string;
  ownPosts: OwnPost[];
  goal: GoalConfig;
  profiles: Profile[];
  posts: ProfilePost[];
  comments: CommentItem[];
  themes: AudienceTheme[];
}
