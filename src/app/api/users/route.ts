import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

/**
 * Example REST API routes for testing1234
 */

// GET /api/users - List all users
export async function GET(request: NextRequest) {
  try {
    
    // Fetch users from database
    const users = await db.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: users,
    });
    
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch users',
      },
      { status: 500 }
    );
  }
}

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name } = body;

    // Validate input
    if (!email || !name) {
      return NextResponse.json(
        {
          success: false,
          error: 'Email and name are required',
        },
        { status: 400 }
      );
    }

    
    // Create user in database
    const user = await db.user.create({
      data: {
        email,
        name,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: user,
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create user',
      },
      { status: 500 }
    );
  }
}
