DROP TABLE IF EXISTS TaskItem;
CREATE TABLE "TaskItem" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME,
    "projectId" INTEGER,
    "title" TEXT,
    "content" TEXT,
    "complete" DATETIME,
    "start_date" DATETIME,
    "userId" INTEGER,
    "status" TEXT
);
DROP TABLE IF EXISTS Project;
CREATE TABLE "Project" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME,
    "name" TEXT,
    "InveiteCode" TEXT,
    "userId" INTEGER
);
