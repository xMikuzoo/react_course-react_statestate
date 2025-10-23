import { ChefHat } from "lucide-react";
export default function Header() {
  return (
    <header className="sticky top-0 bg-white flex border w-full justify-center items-center gap-3 p-4  shadow-sm border-b-1 border-blue-200">
      <ChefHat className="w-10 h-10 text-blue-500" />
      <h1 className="text-2xl font-semibold text-slate-800">Chef Claude</h1>
    </header>
  );
}
