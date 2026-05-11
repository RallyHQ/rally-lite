import prisma from '@/lib/prisma';
import Layout from '@/components/Layout';
import StudiesScaffold from '@/components/StudiesScaffold';

// The page hits the database, so don't try to prerender it at build time.
export const dynamic = 'force-dynamic';

export default async function StudiesPage() {
  // Server component — call Prisma directly. Avoid self-fetching `/api/user`.
  const user = await prisma.user.findFirst();
  return (
    <Layout user={user}>
      <StudiesScaffold />
    </Layout>
  );
}
