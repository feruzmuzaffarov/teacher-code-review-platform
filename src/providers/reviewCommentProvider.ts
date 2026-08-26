import * as vscode from 'vscode';
import { ReviewManager, Review } from '../managers/reviewManager';

export class ReviewCommentProvider implements vscode.TreeDataProvider<ReviewItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<ReviewItem | undefined | null | void> = new vscode.EventEmitter<ReviewItem | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<ReviewItem | undefined | null | void> = this._onDidChangeTreeData.event;

  constructor(private reviewManager: ReviewManager) {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: ReviewItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: ReviewItem): Thenable<ReviewItem[]> {
    const reviews = this.reviewManager.getAllReviews();
    
    if (reviews.length === 0) {
      return Promise.resolve([new ReviewItem(
        'Tekshiruvlar yo\'q',
        undefined,
        vscode.TreeItemCollapsibleState.None
      )]);
    }

    return Promise.resolve(
      reviews.map(review => new ReviewItem(
        review.comment.substring(0, 50) + (review.comment.length > 50 ? '...' : ''),
        review,
        vscode.TreeItemCollapsibleState.None
      ))
    );
  }
}

class ReviewItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly review: Review | undefined,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState
  ) {
    super(label, collapsibleState);

    if (review) {
      this.description = `O'quvchi: ${review.studentId}`;
      this.tooltip = `${review.comment}\n\nSana: ${review.createdAt.toLocaleString()}`;
      if (review.fileName) {
        this.tooltip += `\nFayl: ${review.fileName}`;
      }
      if (review.lineNumber !== undefined) {
        this.tooltip += `\nQator: ${review.lineNumber}`;
      }
    }
  }
}
