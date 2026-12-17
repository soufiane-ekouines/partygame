export type GameId =
  | 'trivia'
  | 'who_knows_who'
  | 'would_you_rather'
  | 'most_likely_to'
  | 'charades'
  | 'word_battle';

export type LicenseType = 'Personal' | 'Family' | 'Lifetime';
export type LicenseStatus = 'active' | 'revoked' | 'expired';

export interface InstallationRecord {
  deviceId: string;
  deviceLabel: string;
  recoveryCode: string;
  activatedAt: string;
  lastSeenAt: string;
}

export interface ActivationHistoryEvent {
  id: string;
  licenseId: string;
  code: string;
  action:
    | 'created'
    | 'activated'
    | 'recovered'
    | 'revoked'
    | 'reactivated'
    | 'deleted'
    | 'denied';
  detail: string;
  deviceId?: string;
  deviceLabel?: string;
  timestamp: string;
}

export interface PublicLicenseInfo {
  valid: boolean;
  code: string;
  licenseType: LicenseType;
  status: LicenseStatus;
  maxInstallations: number;
  usedInstallations: number;
  isDemo: boolean;
  expiresAt: string | null;
  activatedAt: string;
  deviceId: string;
  recoveryCode: string;
  activationToken: string;
}

export interface AdminLicenseRecord {
  id: string;
  code: string;
  licenseType: LicenseType;
  status: LicenseStatus;
  maxInstallations: number;
  usedInstallations: number;
  installations: Omit<InstallationRecord, 'recoveryCode'>[];
  isDemo: boolean;
  customerLabel: string;
  createdAt: string;
  expiresAt: string | null;
  updatedAt: string;
}

export interface PlayerInfo {
  id: string;
  nickname: string;
  avatar: string;
  color: string;
  score: number;
  connected: boolean;
  joinedAt: number;
}

export type RoomPhase =
  | 'lobby'
  | 'instructions'
  | 'playing'
  | 'round_results'
  | 'final_leaderboard';

export interface RoundBreakdownItem {
  playerId: string;
  nickname: string;
  avatar: string;
  pointsEarned: number;
  submissionLabel?: string;
  isWinner?: boolean;
  isValid?: boolean;
  isUnique?: boolean;
}

export interface VoteResultBar {
  id: string;
  label: string;
  count: number;
  percentage: number;
  voterNames: string[];
  isWinner?: boolean;
}

export interface GameRoundResults {
  headline: string;
  subheadline?: string;
  correctOptionIndex?: number;
  correctAnswerText?: string;
  funFact?: string;
  voteBars?: VoteResultBar[];
  playerBreakdowns: RoundBreakdownItem[];
}

export interface GameStateSnapshot {
  gameId: GameId;
  round: number;
  totalRounds: number;
  timerRemaining: number;
  timerTotal: number;
  paused: boolean;
  submittedPlayerIds: string[];
  // Trivia & Who Knows Who
  category?: string;
  question?: string;
  options?: string[];
  // Who Knows Who target
  targetPlayerId?: string;
  targetPlayerName?: string;
  // Would You Rather
  optionA?: string;
  optionB?: string;
  // Most Likely To
  prompt?: string;
  // Charades
  actorPlayerId?: string;
  actorPlayerName?: string;
  charadesGuessedByName?: string | null;
  // Word Battle
  wordCategory?: string;
  targetLetter?: string;
  // Results
  roundResults?: GameRoundResults | null;
}

export interface RoomPublicState {
  pin: string;
  hostConnected: boolean;
  phase: RoomPhase;
  players: PlayerInfo[];
  selectedGameId: GameId | null;
  configuredRounds: number;
  gameState: GameStateSnapshot | null;
  createdAt: number;
  notification?: {
    id: string;
    text: string;
  } | null;
}

export interface GameCatalogItem {
  id: GameId;
  title: string;
  tagline: string;
  description: string;
  playersLabel: string;
  durationLabel: string;
  category: 'Quiz' | 'Social' | 'Action' | 'Word';
  accentColor: string;
  imagePath?: string;
  howToPlay: string[];
}

export const AVATAR_OPTIONS = [
  { id: 'fox', emoji: '🦊', label: 'Fox', color: '#F97316' },
  { id: 'octopus', emoji: '🐙', label: 'Octopus', color: '#EC4899' },
  { id: 'astronaut', emoji: '🧑‍🚀', label: 'Astronaut', color: '#3B82F6' },
  { id: 'dino', emoji: '🦖', label: 'Dino', color: '#10B981' },
  { id: 'crown', emoji: '👑', label: 'Royal', color: '#F59E0B' },
  { id: 'ghost', emoji: '👻', label: 'Phantom', color: '#8B5CF6' },
  { id: 'cat', emoji: '🐱', label: 'Cool Cat', color: '#06B6D4' },
  { id: 'rocket', emoji: '🚀', label: 'Rocket', color: '#EF4444' },
  { id: 'panda', emoji: '🐼', label: 'Panda', color: '#6366F1' },
  { id: 'unicorn', emoji: '🦄', label: 'Unicorn', color: '#D946EF' },
  { id: 'owl', emoji: '🦉', label: 'Night Owl', color: '#14B8A6' },
  { id: 'lion', emoji: '🦁', label: 'Lion', color: '#EAB308' },
] as const;

export const GAME_CATALOG: GameCatalogItem[] = [
  {
    id: 'trivia',
    title: 'Trivia Battle',
    tagline: 'Fast-paced quiz showdown with speed bonuses',
    description:
      'Compete across pop culture, science, movies, and wild world facts. Answer accurately and beat the clock for maximum bonus points.',
    playersLabel: '2–20 players',
    durationLabel: '8–12 min',
    category: 'Quiz',
    accentColor: '#8B5CF6',
    imagePath: '/src/assets/images/game_trivia_battle_1797527004921.jpg',
    howToPlay: [
      'A multiple-choice question appears on the TV screen.',
      'Tap your answer on your phone before the 20-second timer hits zero.',
      'Earn 500 base points plus up to 500 speed bonus points for fast correct answers.',
    ],
  },
  {
    id: 'who_knows_who',
    title: 'Who Knows Who Best?',
    tagline: 'Predict your friends and family in real time',
    description:
      'One player is placed in the spotlight each round. Everyone else tries to predict how they will answer hilarious personal questions.',
    playersLabel: '2–20 players',
    durationLabel: '10–15 min',
    category: 'Social',
    accentColor: '#3B82F6',
    imagePath: '/src/assets/images/game_who_knows_who_1797527005894.jpg',
    howToPlay: [
      'One spotlight player picks their true answer secretly on their phone.',
      'Everyone else predicts which option the spotlight player chose.',
      'Match the spotlight player to score 600 points; the spotlight player earns 150 per correct friend.',
    ],
  },
  {
    id: 'would_you_rather',
    title: 'Would You Rather?',
    tagline: 'Impossible dilemmas and instant crowd debates',
    description:
      'Tackle wild, funny, and agonizing choices. Vote secretly on your phone, then watch the live room split reveal on the TV.',
    playersLabel: '2–20 players',
    durationLabel: '8–10 min',
    category: 'Social',
    accentColor: '#F97316',
    imagePath: '/src/assets/images/game_would_you_rather_1797527007168.jpg',
    howToPlay: [
      'Two wild choices appear side by side on the TV.',
      'Vote for Choice A or Choice B on your phone.',
      'Live voting percentages and player breakdowns reveal on screen—majority voters earn 250 points.',
    ],
  },
  {
    id: 'most_likely_to',
    title: 'Most Likely To',
    tagline: 'Crown the group legends and hilarious culprits',
    description:
      'Vote on which friend or family member is most likely to survive an apocalypse, forget their passport, or go viral.',
    playersLabel: '2–20 players',
    durationLabel: '8–12 min',
    category: 'Social',
    accentColor: '#EC4899',
    howToPlay: [
      'A cheeky "Who is most likely to..." prompt lights up the TV.',
      'Vote secretly on your phone for any player in the room.',
      'The top-voted winner gets 350 points, and everyone who picked the winner scores 200.',
    ],
  },
  {
    id: 'charades',
    title: 'Charades',
    tagline: 'Silent acting, private prompts, living room chaos',
    description:
      'The secret prompt appears ONLY on the actor’s phone. Act it out without a sound while everyone else races to guess!',
    playersLabel: '2–20 players',
    durationLabel: '10–15 min',
    category: 'Action',
    accentColor: '#F59E0B',
    imagePath: '/src/assets/images/game_charades_stage_1797527007800.jpg',
    howToPlay: [
      'The spotlight actor receives a secret word privately on their phone.',
      'Act it out silently in the living room while others shout or type guesses on their phones.',
      'Type the right answer or let the actor mark who guessed it to award 500 points to both.',
    ],
  },
  {
    id: 'word_battle',
    title: 'Word Battle',
    tagline: 'Beat the clock with a category and starting letter',
    description:
      'Think fast! Given a category and a random starting letter, type a clever answer before the buzzer. Unique answers earn double.',
    playersLabel: '2–20 players',
    durationLabel: '8–12 min',
    category: 'Word',
    accentColor: '#06B6D4',
    imagePath: '/src/assets/images/game_word_battle_1797527006994.jpg',
    howToPlay: [
      'A category and a single starting letter appear on the TV.',
      'Type a matching word starting with that letter on your phone before time expires.',
      'Unique valid words score 500 points; shared words score 250 points.',
    ],
  },
];
