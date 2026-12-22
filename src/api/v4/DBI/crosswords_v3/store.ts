// Where one family of crosswords lives in Mongo. The v3 crossword and the "wit" crossword (clues
// built on wordplay) share all the game logic but keep separate pools, daily picks, player states,
// completions and rotation counters, so neither can disturb the other.
export class CrosswordStore {
    constructor(
        public readonly name: string,
        public readonly possiblePrefix: string,   // pool collection is `${possiblePrefix}.${mode}`
        public readonly globalCollection: string,  // the crossword picked for each day
        public readonly stateCollection: string,   // per-player progress
        public readonly completionsCollection: string,
        public readonly counterPrefix: string,     // rotation counter is `${counterPrefix}${mode}`
        public readonly reportStats: boolean,      // MariaDB analytics only know v3 crossword ids
    ) { }
}

export const V3_STORE = new CrosswordStore(
    "v3", "possible_crosswords_v3", "crossword_v3", "player_crossword_v3_state", "crossword_v3_completions", "global_crossword_", true);

export const WIT_STORE = new CrosswordStore(
    "wit", "possible_crosswords_wit", "crossword_wit", "player_crossword_wit_state", "crossword_wit_completions", "global_crossword_wit_", false);
