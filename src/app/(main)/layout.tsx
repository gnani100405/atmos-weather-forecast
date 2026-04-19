import Sidebar from "@/components/Sidebar";
import TopAppBar from "@/components/TopAppBar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="pl-72 w-full min-h-screen">
        <TopAppBar />
        {children}
      </main>
    </div>
  );
}
