import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    const carCategory = formData.get('carCategory')?.toString() || '';
    const carNumber = formData.get('carNumber')?.toString() || '';
    const mobileNumber = formData.get('mobileNumber')?.toString() || '';
    const emailId = formData.get('emailId')?.toString() || '';
    const alternateContact = formData.get('alternateContact')?.toString() || '';
    const address = formData.get('address')?.toString() || '';
    
    // Handle File Upload
    const licenseFile = formData.get('licenseFile') as File | null;
    let licenseBase64 = null;
    
    if (licenseFile) {
      const bytes = await licenseFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      // Create a Data URI
      licenseBase64 = `data:${licenseFile.type};base64,${buffer.toString('base64')}`;
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: 'Database URL not configured on server.' }, { status: 500 });
    }

    const sql = neon(process.env.DATABASE_URL);

    // Create 'leads' table if it doesn't exist
    await sql`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        car_category VARCHAR(100) NOT NULL,
        car_number VARCHAR(50) NOT NULL,
        mobile_number VARCHAR(20) UNIQUE NOT NULL,
        email_id VARCHAR(255) UNIQUE NOT NULL,
        alternate_contact VARCHAR(20),
        address TEXT NOT NULL,
        license_file TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Insert data
    await sql`
      INSERT INTO leads (
        car_category, car_number, mobile_number, email_id, alternate_contact, address, license_file
      ) VALUES (
        ${carCategory}, ${carNumber}, ${mobileNumber}, ${emailId}, ${alternateContact}, ${address}, ${licenseBase64}
      )
    `;

    return NextResponse.json({ success: true });

  } catch (error: any) {
    console.error('Registration API Error:', error);
    
    // Handle Postgres Unique Constraint Violation (Error Code 23505)
    if (error.code === '23505') {
      if (error.constraint?.includes('mobile_number')) {
        return NextResponse.json({ error: 'This mobile number is already registered.' }, { status: 409 });
      }
      if (error.constraint?.includes('email_id')) {
        return NextResponse.json({ error: 'This email is already registered.' }, { status: 409 });
      }
      // Fallback for unique constraint
      return NextResponse.json({ error: 'A lead with this email or phone already exists.' }, { status: 409 });
    }

    return NextResponse.json(
      { error: 'Server error while submitting registration.' },
      { status: 500 }
    );
  }
}
