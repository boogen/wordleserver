import { Post, BodyProp, Route } from "tsoa";
import { inject, injectable } from "inversify";
import { Stats } from "../../../WordleStatsDBI";
import WordleDBI from "../DBI/DBI";
import { Logger } from "../../../logger";
import { WIT_STORE } from "../DBI/crosswords_v3/store";
import { CompletionsReply, CrosswordInitReply, CrosswordV3Service, LeaderboardReply } from "../crossword_v3/crossword_service";

// Crosswords whose clues are built on wordplay. Same game as crossword_v3, separate collections
// (see WIT_STORE), so it has its own daily crossword, progress, completions and leaderboard.
@injectable()
@Route("api/v4/crossword_wit")
export class CrosswordControllerWit {
    private service: CrosswordV3Service;

    constructor(
        @inject(WordleDBI) dbi: WordleDBI,
        @inject(Stats) stats: Stats,
        @inject(Logger) logger: Logger
    ) {
        logger.setContext("CrosswordControllerWit");
        this.service = new CrosswordV3Service(dbi, stats, logger, WIT_STORE);
    }

    @Post("init")
    public async init(@BodyProp() auth_id: string, @BodyProp() mode: string = "adult"): Promise<CrosswordInitReply> {
        return this.service.init(auth_id, mode);
    }

    @Post("save")
    public async save(@BodyProp() auth_id: string, @BodyProp() mode: string = "adult", @BodyProp() row: number, @BodyProp() column: number, @BodyProp() letter: string) {
        return this.service.save(auth_id, mode, row, column, letter);
    }

    // Saves the whole grid in a single request instead of one round trip per letter, so the
    // client can keep accepting input while a save is in flight.
    @Post("save_state")
    public async saveState(@BodyProp() auth_id: string, @BodyProp() grid: string, @BodyProp() revision: number, @BodyProp() mode: string = "adult") {
        return this.service.saveState(auth_id, grid, revision, mode);
    }

    @Post("completions")
    public async completions(@BodyProp() mode: string = "adult"): Promise<CompletionsReply> {
        return this.service.completions(mode);
    }

    @Post("completions/friends")
    public async completionsFriends(@BodyProp() auth_id: string, @BodyProp() mode: string = "adult"): Promise<CompletionsReply> {
        return this.service.completionsFriends(auth_id, mode);
    }

    @Post("global_leaderboard")
    public async globalLeaderboard(): Promise<LeaderboardReply> {
        return this.service.globalLeaderboard();
    }

    @Post("global_leaderboard/friends")
    public async globalLeaderboardFriends(@BodyProp() auth_id: string): Promise<LeaderboardReply> {
        return this.service.globalLeaderboardFriends(auth_id);
    }
}
