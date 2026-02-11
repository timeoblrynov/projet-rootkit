import Objects from "./Object.ts";

export const MarketItems: Objects[] = [
    new Objects(1, "Virus1", 15, "virus", 30, 10, "common", 0.05),
    new Objects(2, "Virus2", 25, "virus", 40, 6, "rare", 0.12),
    new Objects(3, "Virus3", 35, "virus", 60, 3, "epic", 0.2),

    new Objects(4, "Heal1", 15, "heal", 30, 12, "common", 0.04),
    new Objects(5, "Heal2", 25, "heal", 40, 7, "rare", 0.1),
    new Objects(6, "Heal3", 35, "heal", 60, 4, "epic", 0.18),

    new Objects(7, "Def1", 15, "def", 30, 14, "common", 0.03),
    new Objects(8, "Def2", 25, "def", 40, 8, "rare", 0.09),
    new Objects(9, "Def3", 35, "def", 60, 5, "epic", 0.15),
];