import { relations, sql } from "drizzle-orm";
import {
  check,
  integer,
  json,
  pgEnum,
  pgTable,
  primaryKey,
  serial,
  timestamp,
  unique,
  varchar,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: varchar("id", { length: 225 }).primaryKey(),
  username: varchar("username", { length: 255 }).notNull().unique(),
});

export type UserInsertFields = typeof usersTable.$inferInsert;
export type UserSelectResult = typeof usersTable.$inferSelect;

export const usersRelations = relations(usersTable, ({ many }) => ({
  gameStates: many(gameStatesTable),
  badges: many(badgesTable),
}));

export const gameEnum = pgEnum("game_enum", [
  "PHISHING_FRENZY",
  "MALWARE_MAYHEM",
  "WIFI_WOES",
  "PASSWORD_PERILS",
]);

export type Game = (typeof gameEnum)["enumValues"][number];

export const gameStatesTable = pgTable(
  "game_states",
  {
    userId: varchar("user_id", { length: 225 })
      .notNull()
      .references(() => usersTable.id),
    game: gameEnum("game").notNull(),
    highScore: integer("high_score"),
    currentProgress: integer("current_progress").notNull(),
    gameState: json("game_state"),
  },
  (table) => [
    primaryKey({
      name: "game_state_pk",
      columns: [table.userId, table.game],
    }),
    check("high_score_not_negative_check", sql`${table.highScore} >= 0`),
    check(
      "current_progress_not_negative_check",
      sql`${table.currentProgress} >= 0`
    ),
  ]
);

export type GameStateInsertFields = typeof gameStatesTable.$inferInsert;
export type GameStateSelectResult = typeof gameStatesTable.$inferSelect;

export const gameStateRelations = relations(gameStatesTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [gameStatesTable.userId],
    references: [usersTable.id],
  }),
}));

export const badgeTypeEnum = pgEnum("badge_type_enum", [
  "PROGRESS",
  "SCORE",
  "COLLECTOR",
  "LEADERBOARD",
]);

export type BadgeType = (typeof badgeTypeEnum)["enumValues"][number];

export const badgesTable = pgTable(
  "badges",
  {
    id: serial("id").primaryKey(),
    userId: varchar("user_id", { length: 225 })
      .notNull()
      .references(() => usersTable.id),
    game: gameEnum("game"),
    badgeType: badgeTypeEnum("badge_type").notNull(),
    awardedAt: timestamp("awarded_at", { mode: "date" }).notNull(),
  },
  (table) => [
    unique("user_game_badge_type_unique").on(
      table.userId,
      table.game,
      table.badgeType
    ),
    check("awarded_at_check", sql`${table.awardedAt} <= now()`),
  ]
);

export type BadgeInsertFields = typeof badgesTable.$inferInsert;
export type BadgeSelectResult = typeof badgesTable.$inferSelect;

export const badgesRelations = relations(badgesTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [badgesTable.userId],
    references: [usersTable.id],
  }),
}));
