import { Plus } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [ingredients, setIngredients] = useState<string[]>([]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const ingredientValue = formData.get("ingredient") as string;
    if (ingredientValue) {
      setIngredients((prev) => [...prev, ingredientValue]);
    }
  }

  const ingredientsListItems = ingredients.map((ingredient, index) => (
    <li key={index} className="border-b border-slate-200 py-2">
      {ingredient}
    </li>
  ));

  return (
    <>
      <main className="bg-slate-100 min-h-screen px-32 py-16">
        <div className="p-4 flex flex-col gap-2">
          <button
            onClick={() => setIngredients([])}
            className="px-2 rounded-md border w-fit"
          >
            clear ingredients
          </button>
          <form className="" onSubmit={handleSubmit}>
            <div className="flex gap-2">
              <input
                type="text"
                id="ingredient"
                name="ingredient"
                aria-label="ingredient"
                placeholder="e.g. oregano"
                className="border rounded-md px-2 bg-white border-slate-500/50 p-1 grow-1"
              />
              <button
                type="submit"
                className="flex gap-2 items-center px-2  rounded-md bg-slate-900 text-white justify-center"
              >
                <Plus className="size-4" />
                Add ingredient
              </button>
            </div>
          </form>
          <ul className="">{ingredientsListItems}</ul>
        </div>
      </main>
    </>
  );
}
