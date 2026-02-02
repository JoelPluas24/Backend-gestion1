import { Column, Entity } from 'typeorm';
import { BaseDomain } from '../../../common/BaseDomain';

export enum Rol {
  OWNER = 'OWNER',
  DOCENTE = 'DOCENTE',
  GESTOR_FACULTAD = 'GESTOR_FACULTAD',
  GESTOR_ACADEMICO = 'GESTOR_ACADEMICO',
  GESTOR_INVESTIGACION = 'GESTOR_INVESTIGACION',
  DECANO = 'DECANO',
}

@Entity({ name: 'user' })
export class User extends BaseDomain {
  @Column({ type: 'varchar', length: 100, name: 'name' })
  name: string;

  @Column({ type: 'varchar', length: 100, name: 'lastName' })
  lastName: string;

  @Column({ type: 'varchar', length: 100, name: 'email', unique: true })
  email: string;

  @Column({ type: 'enum', enum: Rol, name: 'rol' })
  rol: Rol;

  @Column({ type: 'varchar', length: 100, name: 'password' })
  password: string;

  constructor(data: Partial<User>) {
    super();
    if (data) {
      Object.assign(this, data);
    }
  }

  getApiData() {
    return {
      id: this.id,
      name: this.name,
      lastName: this.lastName,
      email: this.email,
      rol: this.rol,
    };
  }
}
