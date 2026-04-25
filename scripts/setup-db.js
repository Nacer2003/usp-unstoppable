import { sql } from '@neondatabase/serverless';
import fs from 'fs';
import path from 'path';

async function setupDatabase() {
  try {
    console.log('Starting database setup...');
    
    // Read the SQL file
    const sqlPath = path.join(process.cwd(), 'scripts', 'init-db.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf-8');
    
    // Split by semicolon and filter empty statements
    const statements = sqlContent
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));
    
    // Execute each statement
    for (const statement of statements) {
      console.log(`Executing: ${statement.substring(0, 50)}...`);
      await sql(statement);
    }
    
    console.log('✅ Database setup completed successfully!');
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    process.exit(1);
  }
}

setupDatabase();
