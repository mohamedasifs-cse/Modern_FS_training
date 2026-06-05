import logout from "@/actions/logout";

export default function Home() {
  return (
    <>
    <form action={logout}>
      <button>Logout</button>
    </form>
    </>
  );
}
