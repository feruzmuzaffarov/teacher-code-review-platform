import * as vscode from 'vscode';

export class ReviewPanel {
  public static currentPanel: ReviewPanel | undefined;

  private readonly _panel: vscode.WebviewPanel;
  private readonly _extensionUri: vscode.Uri;
  private _disposables: vscode.Disposable[] = [];

  public static createOrShow(extensionUri: vscode.Uri) {
    const column = vscode.window.activeTextEditor
      ? vscode.window.activeTextEditor.viewColumn
      : undefined;

    if (ReviewPanel.currentPanel) {
      ReviewPanel.currentPanel._panel.reveal(column);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      'reviewPanel',
      'Kod Tekshirish Paneli',
      column || vscode.ViewColumn.One,
      {
        enableScripts: true,
        retainContextWhenHidden: true
      }
    );

    ReviewPanel.currentPanel = new ReviewPanel(panel, extensionUri);
  }

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    this._panel = panel;
    this._extensionUri = extensionUri;

    this._update();

    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

    this._panel.onDidChangeViewState(
      () => {
        if (this._panel.visible) {
          this._update();
        }
      },
      null,
      this._disposables
    );
  }

  public dispose() {
    ReviewPanel.currentPanel = undefined;
    this._panel.dispose();
    while (this._disposables.length) {
      const x = this._disposables.pop();
      if (x) {
        x.dispose();
      }
    }
  }

  private _update() {
    this._panel.webview.html = this._getHtmlForWebview();
  }

  private _getHtmlForWebview(): string {
    return `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kod Tekshirish Paneli</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background-color: #1e1e1e;
      color: #e0e0e0;
      padding: 20px;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
    }

    h1 {
      color: #4ec9b0;
      margin-bottom: 20px;
      font-size: 24px;
    }

    .section {
      background-color: #252526;
      border-radius: 5px;
      padding: 15px;
      margin-bottom: 15px;
      border-left: 3px solid #4ec9b0;
    }

    .section h2 {
      color: #9cdcfe;
      font-size: 16px;
      margin-bottom: 10px;
    }

    .form-group {
      margin-bottom: 15px;
    }

    label {
      display: block;
      margin-bottom: 5px;
      color: #d4d4d4;
      font-weight: 500;
    }

    input,
    textarea,
    select {
      width: 100%;
      padding: 8px 12px;
      background-color: #1e1e1e;
      color: #e0e0e0;
      border: 1px solid #3e3e42;
      border-radius: 3px;
      font-family: inherit;
      font-size: 14px;
    }

    input:focus,
    textarea:focus,
    select:focus {
      outline: none;
      border-color: #4ec9b0;
      box-shadow: 0 0 0 2px rgba(78, 201, 176, 0.1);
    }

    textarea {
      resize: vertical;
      min-height: 100px;
    }

    button {
      background-color: #4ec9b0;
      color: #1e1e1e;
      border: none;
      padding: 10px 20px;
      border-radius: 3px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    button:hover {
      background-color: #5ed9c0;
    }

    button:active {
      background-color: #40b9a0;
    }

    .button-group {
      display: flex;
      gap: 10px;
    }

    .button-secondary {
      background-color: #3e3e42;
      color: #e0e0e0;
    }

    .button-secondary:hover {
      background-color: #4e4e52;
    }

    .stat-box {
      background-color: #1e1e1e;
      padding: 12px;
      border-radius: 3px;
      margin-bottom: 10px;
    }

    .stat-label {
      color: #858585;
      font-size: 12px;
      text-transform: uppercase;
    }

    .stat-value {
      color: #4ec9b0;
      font-size: 24px;
      font-weight: bold;
    }

    .message {
      padding: 10px 12px;
      border-radius: 3px;
      margin-bottom: 10px;
    }

    .message.success {
      background-color: rgba(78, 201, 176, 0.2);
      color: #4ec9b0;
      border: 1px solid #4ec9b0;
    }

    .message.error {
      background-color: rgba(244, 113, 116, 0.2);
      color: #f47174;
      border: 1px solid #f47174;
    }

    .rating {
      display: flex;
      gap: 10px;
      margin-top: 5px;
    }

    .star {
      font-size: 24px;
      cursor: pointer;
      color: #3e3e42;
      transition: color 0.2s;
    }

    .star:hover,
    .star.active {
      color: #ffd700;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📝 Kod Tekshirish Paneli</h1>

    <div class="section">
      <h2>🎯 Tez Statistika</h2>
      <div class="stat-box">
        <div class="stat-label">Jami Tekshiruvlar</div>
        <div class="stat-value" id="totalReviews">0</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Tekshirilgan O'quvchilar</div>
        <div class="stat-value" id="studentsReviewed">0</div>
      </div>
    </div>

    <div class="section">
      <h2>✍️ Yangi Tekshiruv Qo'shish</h2>
      <div class="form-group">
        <label for="studentId">O'quvchi ID:</label>
        <input type="text" id="studentId" placeholder="student_001" />
      </div>
      <div class="form-group">
        <label for="fileName">Fayl nomi (ixtiyoriy):</label>
        <input type="text" id="fileName" placeholder="src/index.ts" />
      </div>
      <div class="form-group">
        <label for="lineNumber">Qator raqami (ixtiyoriy):</label>
        <input type="number" id="lineNumber" placeholder="1" />
      </div>
      <div class="form-group">
        <label for="rating">Baho:</label>
        <div class="rating" id="rating">
          <span class="star" data-value="1">★</span>
          <span class="star" data-value="2">★</span>
          <span class="star" data-value="3">★</span>
          <span class="star" data-value="4">★</span>
          <span class="star" data-value="5">★</span>
        </div>
      </div>
      <div class="form-group">
        <label for="comment">Izoh:</label>
        <textarea id="comment" placeholder="Kod haqida o'z fikringizni yozing..."></textarea>
      </div>
      <div class="button-group">
        <button onclick="submitReview()">✓ Tekshiruvni Yuborish</button>
        <button class="button-secondary" onclick="clearForm()">⟲ Tozalash</button>
      </div>
    </div>
  </div>

  <script>
    let selectedRating = 0;

    document.querySelectorAll('.star').forEach(star => {
      star.addEventListener('click', () => {
        selectedRating = star.dataset.value;
        updateStars();
      });
    });

    function updateStars() {
      document.querySelectorAll('.star').forEach(star => {
        if (star.dataset.value <= selectedRating) {
          star.classList.add('active');
        } else {
          star.classList.remove('active');
        }
      });
    }

    function submitReview() {
      const studentId = document.getElementById('studentId').value.trim();
      const comment = document.getElementById('comment').value.trim();
      const fileName = document.getElementById('fileName').value.trim() || null;
      const lineNumber = document.getElementById('lineNumber').value ? parseInt(document.getElementById('lineNumber').value) : null;

      if (!studentId || !comment) {
        alert('O\'quvchi ID va izohni to\'ldiring!');
        return;
      }

      console.log({
        studentId,
        comment,
        fileName,
        lineNumber,
        rating: selectedRating
      });

      alert('Tekshiruv yuborildi: ' + comment.substring(0, 30));
      clearForm();
    }

    function clearForm() {
      document.getElementById('studentId').value = '';
      document.getElementById('comment').value = '';
      document.getElementById('fileName').value = '';
      document.getElementById('lineNumber').value = '';
      selectedRating = 0;
      updateStars();
    }
  </script>
</body>
</html>`;
  }
}
