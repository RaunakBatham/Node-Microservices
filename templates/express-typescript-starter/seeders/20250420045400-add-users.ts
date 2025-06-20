export async function up({ context }: { context: any }) {
    await context.bulkInsert('users', [
        {
            username: 'admin',
            password: 'admin123',
            email: 'admin@example.com',
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ]);
}

export async function down({ context }: { context: any }) {
    await context.bulkDelete('users', {
        username: 'admin',
    });
}