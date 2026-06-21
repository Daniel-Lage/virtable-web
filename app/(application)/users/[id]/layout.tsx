import { Header } from "@/components/header";
import { Color } from "@/models/color";
import { User } from "@/models/items/user";
import { Get } from "@/server/get";
import { UserRound } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function CampaignLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const user: User = await Get(`/usuarios/${id}`, token);

  return (
    <>
      <Header
        title={user.nome}
        subtitle={user.email}
        icon={<UserRound color={Color.PRIMARY} size={30} />}
      />

      {children}
    </>
  );
}
