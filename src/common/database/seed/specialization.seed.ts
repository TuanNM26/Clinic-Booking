import { DataSource } from 'typeorm';
import { Specialization } from '../../../modules/specializations/entities/specialization.entity';
import * as fs from 'fs';
import * as path from 'path';

export const seedSpecializations = async (
  dataSource: DataSource,
): Promise<void> => {
  const repository = dataSource.getRepository(Specialization);

  const filePath = path.resolve(__dirname, '../seed/data/specialization.json');
  const specializations = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  for (const specialization of specializations) {
    const exists = await repository.findOne({
      where: { id: specialization.id },
    });
    if (!exists) {
      await repository.save(repository.create(specialization));
    }
  }

  console.log('✅ Specializations seeded successfully.');
};
