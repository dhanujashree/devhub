import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function MainLayout({ children }){
  return (
    <div className="min-h-screen bg-github">
      <div className="flex">
        <aside className="w-64 bg-sidebar min-h-screen p-6 fixed">
          <Sidebar />
        </aside>

        <div className="flex-1 ml-64">
          <header className="p-4 sticky top-0 bg-github z-10">
            <Navbar />
          </header>

          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
