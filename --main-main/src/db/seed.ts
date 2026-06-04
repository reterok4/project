import { run } from './dbClient';
import { migrate } from './migrate';

async function seed() {
    await migrate();
    const now = new Date().toISOString();

    console.log("Seeding Database...");
    
    // Statuses
    await run(`INSERT OR IGNORE INTO Statuses (name, colorCode) VALUES ('New', '#2196F3');`);
    await run(`INSERT OR IGNORE INTO Statuses (name, colorCode) VALUES ('InProgress', '#FF9800');`);
    await run(`INSERT OR IGNORE INTO Statuses (name, colorCode) VALUES ('Resolved', '#4CAF50');`);

    // Users
    await run(`INSERT OR IGNORE INTO Users (email, name, role, createdAt) VALUES ('admin@test.com', 'Admin User', 'Admin', '${now}');`);
    await run(`INSERT OR IGNORE INTO Users (email, name, role, createdAt) VALUES ('client@test.com', 'Client User', 'Client', '${now}');`);

    // Tickets
    await run(`INSERT OR IGNORE INTO Tickets (authorId, subject, statusId, priority, message, createdAt) 
               VALUES (2, 'Internet is down', 1, 'High', 'Cannot connect to the network since morning.', '${now}');`);

    console.log("Seed completed");
}

seed().catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
});