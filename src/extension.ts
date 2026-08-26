import * as vscode from 'vscode';
import { StudentListProvider } from './providers/studentListProvider';
import { ReviewCommentProvider } from './providers/reviewCommentProvider';
import { ReviewPanel } from './panels/reviewPanel';
import { StudentManager } from './managers/studentManager';
import { ReviewManager } from './managers/reviewManager';

let studentManager: StudentManager;
let reviewManager: ReviewManager;

export function activate(context: vscode.ExtensionContext) {
  console.log('Teacher Code Review Platform faol');

  // Managerlarni initialize qilish
  studentManager = new StudentManager();
  reviewManager = new ReviewManager();

  // View providersni register qilish
  const studentProvider = new StudentListProvider(studentManager);
  vscode.window.registerTreeDataProvider('studentList', studentProvider);

  const reviewProvider = new ReviewCommentProvider(reviewManager);
  vscode.window.registerTreeDataProvider('reviewComments', reviewProvider);

  // Komandalarni register qilish
  const openPanelCmd = vscode.commands.registerCommand(
    'teacher-review.openPanel',
    () => {
      ReviewPanel.createOrShow(context.extensionUri);
    }
  );

  const submitReviewCmd = vscode.commands.registerCommand(
    'teacher-review.submitReview',
    async () => {
      const result = await vscode.window.showInputBox({
        prompt: 'Tekshiruvni tavsifi',
        placeHolder: 'Kod haqida o\'z fikringizni yozing...'
      });
      
      if (result) {
        const studentId = await vscode.window.showInputBox({
          prompt: 'O\'quvchi ID',
          placeHolder: 'student_001'
        });
        
        if (studentId) {
          reviewManager.addReview(studentId, result);
          vscode.window.showInformationMessage('Tekshiruv qo\'shildi!');
          studentProvider.refresh();
          reviewProvider.refresh();
        }
      }
    }
  );

  const addCommentCmd = vscode.commands.registerCommand(
    'teacher-review.addComment',
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage('Faylni tanla!');
        return;
      }

      const comment = await vscode.window.showInputBox({
        prompt: 'Qatorga izoh qo\'shish',
        placeHolder: 'Izohingizni yozing...'
      });

      if (comment) {
        const line = editor.selection.active.line;
        const decoration = vscode.window.createTextEditorDecorationType({
          backgroundColor: 'rgba(255, 200, 0, 0.2)',
          border: '1px solid orange',
          borderRadius: '3px'
        });

        editor.setDecorations(decoration, [
          new vscode.Range(line, 0, line, 1000)
        ]);

        vscode.window.showInformationMessage(`Izoh qo'shildi: ${comment}`);
      }
    }
  );

  context.subscriptions.push(openPanelCmd);
  context.subscriptions.push(submitReviewCmd);
  context.subscriptions.push(addCommentCmd);
}

export function deactivate() {}
