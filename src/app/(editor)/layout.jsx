import './editor.css';

export default function EditorLayout({ children }) {
  return (
    <div>
      <header className="editor-header">
        <h1>Resume Builder</h1>
      </header>
      <main className="editor-main">
        {children}
      </main>
    </div>
  );
}
