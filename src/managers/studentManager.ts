export interface Student {
  id: string;
  name: string;
  email: string;
  submissions: string[];
  status: 'pending' | 'reviewed' | 'approved';
  submittedAt: Date;
}

export class StudentManager {
  private students: Map<string, Student> = new Map();

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleStudents: Student[] = [
      {
        id: 'student_001',
        name: 'Ali Yusupov',
        email: 'ali@example.com',
        submissions: ['index.ts', 'utils.ts'],
        status: 'pending',
        submittedAt: new Date()
      },
      {
        id: 'student_002',
        name: 'Fatima Karimova',
        email: 'fatima@example.com',
        submissions: ['app.ts'],
        status: 'reviewed',
        submittedAt: new Date(Date.now() - 86400000)
      },
      {
        id: 'student_003',
        name: 'Javohir Toshmurodov',
        email: 'javohir@example.com',
        submissions: ['main.ts', 'config.ts'],
        status: 'pending',
        submittedAt: new Date(Date.now() - 172800000)
      }
    ];

    sampleStudents.forEach(student => {
      this.students.set(student.id, student);
    });
  }

  getStudents(): Student[] {
    return Array.from(this.students.values());
  }

  getStudent(id: string): Student | undefined {
    return this.students.get(id);
  }

  updateStudentStatus(id: string, status: 'pending' | 'reviewed' | 'approved') {
    const student = this.students.get(id);
    if (student) {
      student.status = status;
    }
  }

  getPendingStudents(): Student[] {
    return Array.from(this.students.values()).filter(s => s.status === 'pending');
  }

  getReviewedStudents(): Student[] {
    return Array.from(this.students.values()).filter(s => s.status === 'reviewed');
  }
}
