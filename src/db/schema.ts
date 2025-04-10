import { relations, sql } from "drizzle-orm";
import {
  check,
  integer,
  json,
  pgEnum,
  pgTable,
  primaryKey,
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
