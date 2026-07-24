import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    const fullName = formData.get('fullName')?.toString() || '';
    const carCategory = formData.get('carCategory')?.toString() || '';
    const carNumber = formData.get('carNumber')?.toString() || '';
    const mobileNumber = formData.get('mobileNumber')?.toString() || '';
    const emailId = formData.get('emailId')?.toString() || '';
    const alternateContact = formData.get('alternateContact')?.toString() || '';
    const address = formData.get('address')?.toString() || '';
    
    // Handle File Upload for Email Attachment
    const licenseFile = formData.get('licenseFile') as File | null;
    let attachment = null;
    
    if (licenseFile) {
      const bytes = await licenseFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      attachment = {
        filename: licenseFile.name || 'license_document',
        content: buffer,
        contentType: licenseFile.type
      };
    }

    // 1. Save to Database FIRST to check for duplicates
    if (!process.env.DATABASE_URL) {
      console.warn('Database URL not configured. Skipping DB insertion.');
    } else {
      const sql = neon(process.env.DATABASE_URL);

      // Create 'leads' table if it doesn't exist
      await sql`
        CREATE TABLE IF NOT EXISTS leads (
          id SERIAL PRIMARY KEY,
          full_name VARCHAR(100) NOT NULL,
          car_category VARCHAR(100) NOT NULL,
          car_number VARCHAR(50) NOT NULL,
          mobile_number VARCHAR(20) UNIQUE NOT NULL,
          email_id VARCHAR(255) UNIQUE NOT NULL,
          alternate_contact VARCHAR(20),
          address TEXT NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        )
      `;

      // Insert data (excluding license_file per requirements)
      // If mobile_number or email_id is duplicate, this will throw an error and jump to catch block!
      await sql`
        INSERT INTO leads (
          full_name, car_category, car_number, mobile_number, email_id, alternate_contact, address
        ) VALUES (
          ${fullName}, ${carCategory}, ${carNumber}, ${mobileNumber}, ${emailId}, ${alternateContact}, ${address}
        )
      `;
    }

    // 2. Send Email using Nodemailer ONLY AFTER DB SAVE IS SUCCESSFUL
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'rahoolkharat@gmail.com',
        pass: 'ayzr kfpy iros zspq',
      },
    });

    const mailOptions: any = {
      from: 'rahoolkharat@gmail.com',
      to: 'ops@rigteq.com',
      subject: `New Lead: ${fullName} - ${mobileNumber}`,
      text: `New Partner Registration:
      
Name: ${fullName}
Car Category: ${carCategory}
Car Number: ${carNumber}
Mobile Number: ${mobileNumber}
Email ID: ${emailId}
Alternate Contact: ${alternateContact || 'N/A'}
Residential Address: ${address}

*Note: Driving License document is attached if provided.*`,
    };

    if (attachment) {
      mailOptions.attachments = [attachment];
    }

    // Send the email
    await transporter.sendMail(mailOptions);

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
      return NextResponse.json({ error: 'A lead with this email or phone already exists.' }, { status: 409 });
    }

    return NextResponse.json(
      { error: 'Server error while submitting registration.' },
      { status: 500 }
    );
  }
}
