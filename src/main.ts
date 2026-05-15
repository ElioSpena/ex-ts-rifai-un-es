import dayjs from "dayjs";

type Recipe = {
  userId: number;
};

type Chef = {
  birthDate: string;
};

function isRecipe(data: unknown): data is Recipe {
  return (
    typeof data === "object" &&
    data !== null &&
    "userId" in data &&
    typeof data.userId === "number"
  );
}

function isChef(data: unknown): data is Chef {
  return (
    typeof data === "object" &&
    data !== null &&
    "birthDate" in data &&
    typeof data.birthDate === "string"
  );
}

async function getChefBirthday(id: number): Promise<string | null> {
  try {
    const recipeResp = await fetch(`https://dummyjson.com/recipes/${id}`);

    if (!recipeResp.ok) {
      throw new Error(
        `Errore HTTP  ${recipeResp.status}: ${recipeResp.statusText}`,
      );
    }

    const recipe: unknown = await recipeResp.json();

    if (!isRecipe(recipe)) {
      throw new Error("Dati non validi!");
    }

    const userId = recipe.userId;

    const chefResp = await fetch(`https://dummyjson.com/users/${userId}`);

    if (!chefResp.ok) {
      throw new Error(
        `Errore HTTP  ${chefResp.status}: ${chefResp.statusText}`,
      );
    }

    const chef: unknown = await chefResp.json();

    if (!isChef(chef)) {
      throw new Error("Dati non validi!");
    }

    const birthDate = dayjs(chef.birthDate).format("DD/MM/YYYY");

    return birthDate;
  } catch (err) {
    if (err instanceof Error) {
      console.log(`Errore: ${err.message}`);
    } else {
      console.log(err);
    }
    return null;
  }
}

(async () => {
  const chefBirthDate = await getChefBirthday(2);
  console.log(`La data di nascita dello chef è: ${chefBirthDate}`);
})();
