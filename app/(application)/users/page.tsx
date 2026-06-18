import { MyButton } from "@/components/my_button";
import { MyMenu } from "@/components/my_menu";
import { User } from "@/models/items/user";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function UserListPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const user: User[] = await Get("/usuarios", token);

  return (
    <MyMenu>
      <MyButton action={"/home"} className="absolute top-20 left-4">
        Voltar
      </MyButton>
      {user.map((value) => (
        <div key={value.id}>
          <div>{value.nome}</div>
          <div>{value.email}</div>
        </div>
      ))}
    </MyMenu>
  );
}
