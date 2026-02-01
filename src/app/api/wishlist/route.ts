import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { wishlist: true },
  });

  return NextResponse.json({ wishlist: user?.wishlist ?? [] });
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productId } = await request.json();
  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ error: "productId required" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { wishlist: true },
  });

  const current = (user?.wishlist ?? []) as string[];

  if (current.includes(productId)) {
    return NextResponse.json({ wishlist: current });
  }

  const updated = [...current, productId];

  await prisma.user.update({
    where: { email: session.user.email },
    data: { wishlist: updated },
  });

  return NextResponse.json({ wishlist: updated });
}

export async function DELETE(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productId } = await request.json();
  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ error: "productId required" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { wishlist: true },
  });

  const current = (user?.wishlist ?? []) as string[];
  const updated = current.filter((id) => id !== productId);

  await prisma.user.update({
    where: { email: session.user.email },
    data: { wishlist: updated },
  });

  return NextResponse.json({ wishlist: updated });
}
