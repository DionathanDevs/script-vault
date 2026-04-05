/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
    await knex.schema.createTable('items', (table) => {
        table.increments('id').primary();
        table.enum('type', ['script', 'link', 'readme']).notNullable();
        table.string('title', 255).notNullable();
        table.text('content').notNullable();
        table.string('language', 100).nullable();
        table.string('tags', 500).nullable();
        table.timestamp('created_at').defaultTo(knex.fn.now());
        table.timestamp('updated_at').defaultTo(knex.fn.now());
    });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
    await knex.schema.dropTableIfExists('items');
}
