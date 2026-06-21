import { TextButton } from "@/components/text_button";
import { MyMenu } from "@/components/my_menu";
import { ItemView } from "@/components/item_view";
import { UserRound } from "lucide-react";
import { User } from "@/models/items/user";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Color } from "@/models/color";

export default async function UserListPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const userList: User[] = await Get("/usuarios", token);

  return (
    <MyMenu>
      {userList.map((user) => (
        <TextButton key={user.id} action={`/users/${user.id}`}>
          <ItemView
            title={user.nome}
            subtitle={user.email}
            icon={<UserRound color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
