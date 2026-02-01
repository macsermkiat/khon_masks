import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 }
      );
    }

    const [orderCount, totalRevenue, userCount] = await Promise.all([
      prisma.order.count(),
      prisma.order.aggregate({ _sum: { total: true } }),
      prisma.user.count(),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        totalOrders: orderCount,
        totalRevenue: totalRevenue._sum.total ?? 0,
        totalUsers: userCount,
      },
    });
  } catch {
    return NextResponse.json({
      success: true,
      data: { totalOrders: 0, totalRevenue: 0, totalUsers: 0 },
    });
  }
}
