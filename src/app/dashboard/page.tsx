import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/login")

  const user = await prisma.user.findUnique({
    where: { email: session.user.email! },
    include: { transactions: true },
  })

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Welcome, {session.user.name || session.user.email}</h1>
      <p className="mt-2">You have {user?.transactions.length || 0} transactions.</p>
    </div>
  );
}