import { User } from "@/models/items/user";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { UserRound } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { Header } from "@/components/header";
import { Color } from "@/models/color";

export default async function CampaignLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const user: User = await Get("/eu", token);

  return (
    <>
      <Header
        title={user.nome}
        subtitle={user.email}
        updateAction={"/profile/update"}
        deleteAction={async () => {
          "use server";

          await Delete("/eu", token);

          redirect("/characters");
        }}
        icon={<UserRound color={Color.PRIMARY} size={30} />}
      />
      {children}
    </>
  );
}
