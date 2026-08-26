import * as vscode from 'vscode';
import { StudentManager, Student } from '../managers/studentManager';

export class StudentListProvider implements vscode.TreeDataProvider<StudentItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<StudentItem | undefined | null | void> = new vscode.EventEmitter<StudentItem | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<StudentItem | undefined | null | void> = this._onDidChangeTreeData.event;

  constructor(private studentManager: StudentManager) {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: StudentItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: StudentItem): Thenable<StudentItem[]> {
    if (!element) {
      const students = this.studentManager.getStudents();
      return Promise.resolve(
        students.map(student => new StudentItem(
          student.name,
          student,
          vscode.TreeItemCollapsibleState.Collapsed
        ))
      );
    }

    if (element.student) {
      return Promise.resolve(
        element.student.submissions.map(submission => new StudentItem(
          submission,
          undefined,
          vscode.TreeItemCollapsibleState.None
        ))
      );
    }

    return Promise.resolve([]);
  }
}

class StudentItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly student: Student | undefined,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState
  ) {
    super(label, collapsibleState);

    if (student) {
      this.description = `${student.email} (${student.status})`;
      this.iconPath = this.getStatusIcon(student.status);
      this.tooltip = `ID: ${student.id}\nStatus: ${student.status}\nSubmitted: ${student.submittedAt.toLocaleString()}`;
    }
  }

  private getStatusIcon(status: string): string {
    switch (status) {
      case 'pending':
        return '$(circle-outline)';
      case 'reviewed':
        return '$(check-circle-outline)';
      case 'approved':
        return '$(check-circle)';
      default:
        return '';
    }
  }
}
