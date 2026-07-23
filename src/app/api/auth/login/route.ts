import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Placeholder - will connect to D1 database
    // For now, accept any login for testing
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password harus diisi" },
        { status: 400 }
      );
    }

    // TODO: Verify against D1 database with bcrypt
    // const user = await db.select().from(users).where(eq(users.email, email));
    // if (!user) return NextResponse.json({ error: "User tidak ditemukan" });
    // const validPassword = await bcrypt.compare(password, user[0].password);
    // if (!validPassword) return NextResponse.json({ error: "Password salah" });

    // Mock user for development
    const mockUser = {
      id: 1,
      email: email,
      namaLengkap: "Admin Sekolah",
      role: "admin",
      tenantId: 1,
    };

    return NextResponse.json({
      success: true,
      user: mockUser,
      token: "mock-jwt-token",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
