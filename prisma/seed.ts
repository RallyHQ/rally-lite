import { PrismaClient, StudyStatus } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

const NUMBER_OF_USERS = 4;
const NUMBER_OF_STUDIES = 1000;

const studyStatuses: StudyStatus[] = [
  StudyStatus.DRAFT,
  StudyStatus.COMPLETED,
  StudyStatus.PUBLISHED,
];

const users = Array.from({ length: NUMBER_OF_USERS }).map((_, index) => ({
  id: `${index}`,
  name: `${faker.person.firstName()} ${faker.person.lastName()}`,
  accountId: '1',
}));

async function main() {
  await prisma.user.createMany({ data: users });

  await Promise.all(
    Array.from({ length: NUMBER_OF_STUDIES }).map(() =>
      prisma.study.create({
        data: {
          ownerId: `${Math.floor(Math.random() * NUMBER_OF_USERS)}`,
          name: `Research about ${faker.commerce.productAdjective()} ${faker.commerce.product()}`,
          participantCount: Math.floor(Math.random() * 1000),
          status: studyStatuses[Math.floor(Math.random() * studyStatuses.length)],
          createdAt: faker.date.recent({ days: 365 }),
        },
      })
    )
  );
}

main().finally(async () => {
  await prisma.$disconnect();
});
