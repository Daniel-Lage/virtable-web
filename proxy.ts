import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("token")?.value;

  // usuario não autenticado é direcionado para a página de login
  if (!token) {
    if (pathname === "/login" || pathname === "/signin") {
      return NextResponse.next();
    }

    return NextResponse.redirect(new URL("/login", request.url));
  }

  // usuário autenticado é direcionado para a página de perfil
  if (pathname === "/login" || pathname === "/signin") {
    return NextResponse.redirect(new URL("/profile", request.url));
  }

  // verifica se o token ainda é válido
  try {
    const apiBaseUrl = process.env.API_BASE_URL;

    if (!apiBaseUrl) {
      throw new Error("API_BASE_URL is not defined");
    }

    const response = await fetch(apiBaseUrl + "/eu", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    if (response.status === 401) {
      const redirectResponse = NextResponse.redirect(
        new URL("/login", request.url),
      );

      redirectResponse.cookies.delete("token");

      return redirectResponse;
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Error validating token:", error);
    const redirectResponse = NextResponse.redirect(
      new URL("/login", request.url),
    );

    redirectResponse.cookies.delete("token");

    return redirectResponse;
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
