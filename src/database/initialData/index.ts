import { generate } from 'generate-password';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Rol, User } from '../../modules/user/domain/User';
import { DONE } from '../../utils/customLogs';

const initialMasterUser = async (AppDataSource: DataSource) => {
  const userRepository = AppDataSource.getRepository('user');

  const existingUser = await userRepository.findOne({
    where: {
      email: 'joelpluas@email.com',
    },
  });

  if (existingUser) {
    return;
  }

  const password = generate({
    length: 15,
    numbers: true,
    uppercase: true,
    symbols: false,
  });

  const encryptPassword = await bcrypt.hash(password, 10);

  const user = new User({
    email: 'joelpluas@email.com',
    name: 'Joel',
    lastName: 'Pluas',
    rol: Rol.OWNER,
    password: encryptPassword,
  });

  await userRepository.save(user);
  console.log(DONE, password);
};

export const initialData = async (AppDataSource: DataSource) => {
  await initialMasterUser(AppDataSource);
};
