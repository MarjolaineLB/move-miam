import { prisma } from '@/lib/prisma'

export default async function Home() {
  const meals = await prisma.meal.findMany()
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
        Move & Miam
      </h1>
      <p>Régalez vous !</p>

      {meals.map((meal: {id: string; date: Date; description: string; type: string}) => (
        <div key={meal.id}>
          <h2> {new Date(meal.date).toISOString().split("T")[0]}</h2>
          <p>{meal.type} : {meal.description}</p>
        </div>
      ))}

    </div>
    
  );
}
