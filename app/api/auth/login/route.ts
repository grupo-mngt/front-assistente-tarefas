import { NextRequest, NextResponse } from "next/server";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24,
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: "E-mail e senha são obrigatórios." },
        { status: 400 },
      );
    }

    const response = await fetch(`${process.env.API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            "E-mail ou senha não encontrados. Entre em contato com o administrador do sistema",
        },
        { status: response.status === 401 ? 401 : 400 },
      );
    }

    if (!data?.access_token) {
      return NextResponse.json(
        {
          error: "Falha ao autenticar. Tente novamente mais tarde.",
        },
        { status: 502 },
      );
    }

    const nextResponse = NextResponse.json({
      access_token: data.access_token,
      token_type: data.token_type || "bearer",
    });

    nextResponse.cookies.set("access_token", data.access_token, cookieOptions);
    return nextResponse;
  } catch (error) {
    console.error("Erro ao chamar API de login:", error);
    return NextResponse.json(
      {
        error: "Falha ao conectar com o serviço de autenticação.",
      },
      { status: 500 },
    );
  }
}
