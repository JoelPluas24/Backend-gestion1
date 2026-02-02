import { Column, Entity } from 'typeorm';
import { BaseDomain } from '../../../common/BaseDomain';

export enum DedicationType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  HALF_TIME = 'HALF_TIME',
}

export enum TrainingType {
  ACADEMIC_EDUCATION = 'ACADEMIC_EDUCATION',
  PROFESSIONAL_TRAINING_COURSE = 'PROFESSIONAL_TRAINING_COURSE',
  RESEARCH_AREA_COURSE = 'RESEARCH_AREA_COURSE',
  NATIONAL_INTERNATIONAL_INSTITUTION = 'NATIONAL_INTERNATIONAL_INSTITUTION',
}

export enum CertificateOption {
  ENROLLED_IN_PROGRESS = 'ENROLLED_IN_PROGRESS',
  CERTIFICATE_ISSUED_BY_ACADEMIC_VICE_RECTORATE = 'CERTIFICATE_ISSUED_BY_ACADEMIC_VICE_RECTORATE',
  CERTIFICATE_ISSUED_BY_NATIONAL_INTERNATIONAL_UNIVERSITY = 'CERTIFICATE_ISSUED_BY_NATIONAL_INTERNATIONAL_UNIVERSITY',
}

@Entity({ name: 'training' })
export class Training extends BaseDomain {
  @Column({ type: 'bigint', name: 'startPeriod' }) // mandar el timestamp
  startPeriod: number;

  @Column({ type: 'bigint', name: 'endPeriod' }) // mandar el timestamp
  endPeriod: number;

  @Column({ type: 'varchar', name: 'hours' })
  hours: string;

  @Column({ type: 'varchar', name: 'professorType', length: 100 }) // mandar el string
  professorType: string;

  @Column({ type: 'enum', name: 'dedicationType', enum: DedicationType }) // mandar el enum
  dedicationType: DedicationType;

  @Column({ type: 'enum', name: 'trainingType', enum: TrainingType }) // mandar el enum
  trainingType: TrainingType;

  @Column({ type: 'enum', name: 'certificateOption', enum: CertificateOption }) // mandar el enum
  certificateOption: CertificateOption;

  @Column({ type: 'varchar', name: 'comments', length: 500 }) // mandar el string
  comments: string;

  @Column({ type: 'varchar', name: 'trainingLink', length: 200 }) // mandar el string
  trainingLink: string;

  constructor(data: Partial<Training>) {
    super();
    if (data) {
      Object.assign(this, data);
    }
  }

  getApiData() {
    return {
      id: this.id,
      startPeriod: this.startPeriod,
      endPeriod: this.endPeriod,
      hours: this.hours,
      professorType: this.professorType,
      dedicationType: this.dedicationType,
      trainingType: this.trainingType,
      certificateOption: this.certificateOption,
      comments: this.comments,
      trainingLink: this.trainingLink,
    };
  }
}
