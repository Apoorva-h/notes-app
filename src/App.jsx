import { useState, useMemo, useCallback } from "react";

const COLORS = [
  { bg: "#EAF3DE", text: "#3B6D11", border: "#97C459" },
  { bg: "#E6F1FB", text: "#185FA5", border: "#85B7EB" },
  { bg: "#FAEEDA", text: "#854F0B", border: "#EF9F27" },
  { bg: "#FAECE7", text: "#993C1D", border: "#F0997B" },
  { bg: "#EEEDFE", text: "#534AB7", border: "#AFA9EC" },
  { bg: "#E1F5EE", text: "#0F6E56", border: "#5DCAA5" },
  { bg: "#FBEAF0", text: "#993556", border: "#ED93B1" },
];

const NOTE_COLORS = [
  { id: "default", label: "Default" },
  { id: "red", label: "Coral Red" },
  { id: "orange", label: "Peach Orange" },
  { id: "yellow", label: "Sand Yellow" },
  { id: "green", label: "Mint Green" },
  { id: "blue", label: "Sky Blue" },
  { id: "purple", label: "Lavender" },
  { id: "pink", label: "Blossom Pink" },
];

function getTagColor(tag) {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) hash = tag.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

// Crisp Vector Icons
function PinIcon({ pinned }) {
  return (
    <svg 
      width="15" 
      height="15" 
      viewBox="0 0 24 24" 
      fill={pinned ? "currentColor" : "none"} 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      style={{ transform: pinned ? "none" : "rotate(30deg)", transition: "transform 0.2s" }}
    >
      <line x1="12" y1="17" x2="12" y2="22"></line>
      <path d="M5 17h14v-1.76a2 2 0 0 0-.44-1.24l-2.78-3.5A2 2 0 0 1 15 9.26V5a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4.26a2 2 0 0 1-.78 1.24l-2.78 3.5a2 2 0 0 0-.44 1.24Z"></path>
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      <line x1="10" y1="11" x2="10" y2="17"></line>
      <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--color-text-tertiary)" }}>
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  );
}

function TagBadge({ tag, onRemove, onClick, selected }) {
  const c = getTagColor(tag);
  return (
    <span
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 500,
        background: selected ? c.border : c.bg,
        color: selected ? "#fff" : c.text,
        border: `1px solid ${c.border}`,
        cursor: onClick ? "pointer" : "default",
        userSelect: "none",
        transition: "all 0.15s",
      }}
    >
      {tag}
      {onRemove && (
        <span
          onClick={(e) => { e.stopPropagation(); onRemove(tag); }}
          style={{ marginLeft: 2, opacity: 0.7, cursor: "pointer", fontSize: 14, lineHeight: 1 }}
        >
          ×
        </span>
      )}
    </span>
  );
}

function NoteCard({ note, onDelete, onEdit, onTogglePin, onRestore, onPermanentDelete, isTrashTab, sortOrder }) {
  const [hovered, setHovered] = useState(false);
  const date = new Date(note.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
  const updatedDate = note.updatedAt ? new Date(note.updatedAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
  }) : null;

  const colorKey = note.color || "default";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: `var(--note-color-${colorKey}-bg)`,
        border: `1px solid var(--note-color-${colorKey}-border)`,
        borderRadius: "var(--border-radius-lg)",
        padding: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        boxShadow: hovered ? "0 8px 20px rgba(0,0,0,0.08)" : "0 2px 4px rgba(0,0,0,0.02)",
        transform: hovered ? "translateY(-3px)" : "none",
      }}
    >
      {/* Pin Icon Top Right */}
      {!isTrashTab && (
        <div style={{ position: "absolute", top: 12, right: 12, zIndex: 10 }}>
          <button
            onClick={() => onTogglePin(note.id)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 6,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: note.pinned ? "var(--color-text-info)" : `var(--note-color-${colorKey}-text)`,
              opacity: note.pinned ? 1 : (hovered ? 0.6 : 0),
              transition: "all 0.2s ease",
            }}
            title={note.pinned ? "Unpin note" : "Pin note"}
          >
            <PinIcon pinned={note.pinned} />
          </button>
        </div>
      )}

      {/* Title */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingRight: isTrashTab ? 0 : 24 }}>
        <h3 style={{
          margin: 0, 
          fontSize: 16, 
          fontWeight: 600, 
          lineHeight: 1.4, 
          flex: 1,
          color: `var(--note-color-${colorKey}-text)`,
          wordBreak: "break-word"
        }}>
          {note.title}
        </h3>
      </div>

      {/* Content */}
      {note.content && (
        <p style={{
          margin: 0,
          fontSize: 14,
          color: `var(--note-color-${colorKey}-text-sub)`,
          lineHeight: 1.6,
          display: "-webkit-box",
          WebkitLineClamp: 5,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word"
        }}>
          {note.content}
        </p>
      )}

      {/* Tags */}
      {note.tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
          {note.tags.map(tag => <TagBadge key={tag} tag={tag} />)}
        </div>
      )}

      {/* Footer & Actions */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginTop: "auto", 
        paddingTop: 10,
        borderTop: `1px solid var(--note-color-${colorKey}-border)`,
        fontSize: 11,
        color: `var(--note-color-${colorKey}-text-sub)`,
        opacity: 0.9
      }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span>{date}</span>
          {updatedDate && sortOrder === "updated" && (
            <span style={{ fontSize: 9, opacity: 0.8 }}>(edited {updatedDate})</span>
          )}
        </div>

        <div style={{ 
          display: "flex", 
          gap: 6, 
          opacity: hovered ? 1 : 0.2, 
          transition: "opacity 0.2s ease" 
        }}>
          {isTrashTab ? (
            <>
              <button
                onClick={() => onRestore(note.id)}
                style={{
                  background: "none", 
                  border: "1px solid var(--color-border-secondary)",
                  borderRadius: 6, 
                  padding: "4px 8px", 
                  cursor: "pointer",
                  fontSize: 11, 
                  fontWeight: 500,
                  color: "var(--color-text-info)",
                }}
              >
                Restore
              </button>
              <button
                onClick={() => onPermanentDelete(note.id)}
                style={{
                  background: "none", 
                  border: "1px solid var(--color-border-secondary)",
                  borderRadius: 6, 
                  padding: "4px 8px", 
                  cursor: "pointer",
                  fontSize: 11, 
                  fontWeight: 500,
                  color: "var(--color-text-danger)",
                }}
              >
                Delete Forever
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onEdit(note)}
                style={{
                  background: "none", 
                  border: "1px solid var(--color-border-secondary)",
                  borderRadius: 6, 
                  padding: "4px 8px", 
                  cursor: "pointer",
                  fontSize: 11, 
                  fontWeight: 500,
                  color: `var(--note-color-${colorKey}-text)`,
                }}
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(note.id)}
                style={{
                  background: "none", 
                  border: "1px solid var(--color-border-secondary)",
                  borderRadius: 6, 
                  padding: "4px 8px", 
                  cursor: "pointer",
                  fontSize: 11, 
                  fontWeight: 500,
                  color: "var(--color-text-danger)",
                }}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function NoteForm({ initial, onSave, onCancel }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [content, setContent] = useState(initial?.content || "");
  const [tags, setTags] = useState(initial?.tags || []);
  const [color, setColor] = useState(initial?.color || "default");
  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState({});

  const addTag = () => {
    const t = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (!t) return;
    if (tags.includes(t)) { setTagInput(""); return; }
    if (t.length > 30) { setErrors(e => ({ ...e, tag: "Tag too long (max 30 chars)" })); return; }
    setTags(prev => [...prev, t]);
    setTagInput("");
    setErrors(e => ({ ...e, tag: null }));
  };

  const removeTag = (tag) => setTags(prev => prev.filter(t => t !== tag));

  const handleTagKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(); }
    if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      setTags(prev => prev.slice(0, -1));
    }
  };

  const validate = () => {
    const errs = {};
    if (!title.trim()) errs.title = "Title is required";
    if (title.trim().length > 100) errs.title = "Title too long (max 100 chars)";
    if (content.length > 5000) errs.content = "Content too long (max 5000 chars)";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({ title: title.trim(), content: content.trim(), tags, color });
  };

  return (
    <div style={{
      background: "var(--color-background-primary)",
      border: "1px solid var(--color-border-tertiary)",
      borderRadius: 16, 
      padding: "1.5rem", 
      display: "flex", 
      flexDirection: "column", 
      gap: 16,
      boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
    }}>
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
        {initial ? "Edit Note" : "Create New Note"}
      </h2>

      <div>
        <input
          type="text"
          placeholder="Note title *"
          value={title}
          onChange={e => { setTitle(e.target.value); setErrors(er => ({ ...er, title: null })); }}
          style={{ width: "100%", boxSizing: "border-box", fontSize: 15, padding: "10px 14px" }}
        />
        {errors.title && <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--color-text-danger)" }}>{errors.title}</p>}
      </div>

      <div>
        <textarea
          placeholder="Write your note here…"
          value={content}
          onChange={e => { setContent(e.target.value); setErrors(er => ({ ...er, content: null })); }}
          rows={5}
          style={{ width: "100%", boxSizing: "border-box", fontSize: 14, padding: "10px 14px", resize: "vertical" }}
        />
        <p style={{ margin: "4px 0 0", fontSize: 11, color: "var(--color-text-tertiary)", textAlign: "right" }}>
          {content.length}/5000
        </p>
        {errors.content && <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--color-text-danger)" }}>{errors.content}</p>}
      </div>

      {/* Color Swatch Picker */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-secondary)" }}>
          Note Color
        </label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {NOTE_COLORS.map(c => {
            const isSelected = color === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setColor(c.id)}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  backgroundColor: `var(--note-color-${c.id}-bg)`,
                  border: isSelected 
                    ? "2px solid var(--color-text-info)" 
                    : `1px solid var(--note-color-${c.id}-border)`,
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.2s ease",
                  transform: isSelected ? "scale(1.15)" : "scale(1)",
                  boxShadow: isSelected 
                    ? "0 4px 10px rgba(0,0,0,0.15)" 
                    : "0 1px 3px rgba(0,0,0,0.05)",
                }}
                title={c.label}
              />
            );
          })}
        </div>
      </div>

      <div>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            type="text"
            placeholder="Add tags (press Enter or comma)"
            value={tagInput}
            onChange={e => { setTagInput(e.target.value); setErrors(er => ({ ...er, tag: null })); }}
            onKeyDown={handleTagKeyDown}
            style={{ flex: 1, fontSize: 14, padding: "10px 14px" }}
          />
          <button onClick={addTag} style={{ padding: "10px 18px", fontSize: 14, fontWeight: 500 }}>Add</button>
        </div>
        {errors.tag && <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--color-text-danger)" }}>{errors.tag}</p>}
        {tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
            {tags.map(tag => <TagBadge key={tag} tag={tag} onRemove={removeTag} />)}
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
        <button 
          onClick={onCancel} 
          style={{ 
            padding: "8px 16px", 
            fontSize: 14, 
            fontWeight: 500,
            borderRadius: "var(--border-radius-md)",
            border: "1px solid var(--color-border-secondary)",
            background: "none",
            color: "var(--color-text-secondary)"
          }}
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          style={{
            padding: "8px 20px", 
            fontSize: 14,
            fontWeight: 500,
            borderRadius: "var(--border-radius-md)",
            background: "var(--color-text-info)", 
            color: "#fff",
            border: "1px solid var(--color-text-info)",
            boxShadow: "0 2px 6px rgba(26, 115, 232, 0.2)",
          }}
        >
          {initial ? "Save Changes" : "Create Note"}
        </button>
      </div>
    </div>
  );
}

function EmptyState({ filtered, isTrashTab }) {
  return (
    <div style={{ textAlign: "center", padding: "4rem 1rem", color: "var(--color-text-secondary)" }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>
        {isTrashTab ? "🗑️" : "📝"}
      </div>
      <p style={{ fontSize: 16, margin: 0, fontWeight: 600 }}>
        {isTrashTab 
          ? "Trash is empty"
          : (filtered ? "No notes match this filter" : "No notes yet")
        }
      </p>
      <p style={{ fontSize: 14, margin: "8px 0 0", color: "var(--color-text-tertiary)" }}>
        {isTrashTab
          ? "Deleted notes will appear here. You can restore them or delete permanently."
          : (filtered ? "Try searching for something else or clearing filters" : "Create a note above to get started!")
        }
      </p>
    </div>
  );
}

export default function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("notes-app-data");
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [showForm, setShowForm] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [activeTag, setActiveTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [currentTab, setCurrentTab] = useState("notes"); // "notes" | "trash"

  const persist = useCallback((updated) => {
    setNotes(updated);
    try { localStorage.setItem("notes-app-data", JSON.stringify(updated)); } catch {}
  }, []);

  const allTags = useMemo(() => {
    const counts = {};
    // Only compile tags of active (non-trashed) notes
    notes.filter(n => !n.trashed).forEach(n => n.tags.forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [notes]);

  const filteredNotes = useMemo(() => {
    let result = notes;

    // Filter by Tab (Active vs Trashed)
    if (currentTab === "notes") {
      result = result.filter(n => !n.trashed);
    } else {
      result = result.filter(n => n.trashed);
    }

    // Filter by selected tag
    if (activeTag) result = result.filter(n => n.tags.includes(activeTag));

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(n =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        n.tags.some(t => t.includes(q))
      );
    }

    // Sort matching notes
    return result.sort((a, b) => {
      if (sortOrder === "newest") return b.createdAt - a.createdAt;
      if (sortOrder === "oldest") return a.createdAt - b.createdAt;
      if (sortOrder === "updated") return (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt);
      if (sortOrder === "alphabetical") return a.title.localeCompare(b.title);
      return b.createdAt - a.createdAt;
    });
  }, [notes, currentTab, activeTag, searchQuery, sortOrder]);

  const handleCreate = (data) => {
    const note = { 
      id: Date.now(), 
      ...data, 
      pinned: false, 
      trashed: false, 
      createdAt: Date.now(), 
      updatedAt: Date.now() 
    };
    persist([note, ...notes]);
    setShowForm(false);
  };

  const handleEdit = (data) => {
    persist(notes.map(n => n.id === editNote.id ? { ...n, ...data, updatedAt: Date.now() } : n));
    setEditNote(null);
  };

  const handleTrash = (id) => {
    persist(notes.map(n => n.id === id ? { ...n, trashed: true, pinned: false } : n));
  };

  const handleRestore = (id) => {
    persist(notes.map(n => n.id === id ? { ...n, trashed: false } : n));
  };

  const handlePermanentDelete = (id) => {
    if (window.confirm("Permanently delete this note? This action cannot be undone.")) {
      persist(notes.filter(n => n.id !== id));
    }
  };

  const handleEmptyTrash = () => {
    if (window.confirm("Permanently delete all notes in Trash? This cannot be undone.")) {
      persist(notes.filter(n => !n.trashed));
    }
  };

  const togglePin = (id) => {
    persist(notes.map(note =>
      note.id === id ? { ...note, pinned: !note.pinned } : note
    ));
  };

  const exportJSON = () => {
    // Only export active notes
    const activeNotes = notes.filter(n => !n.trashed);
    const blob = new Blob([JSON.stringify(activeNotes, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "notes.json";
    link.click();
  };

  const exportTXT = () => {
    // Only export active notes
    const activeNotes = notes.filter(n => !n.trashed);
    const content = activeNotes.map(note =>
      `Title: ${note.title}\n\n${note.content}\n\nTags: ${note.tags.join(", ")}`
    ).join("\n\n------------------\n\n");

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "notes.txt";
    link.click();
  };

  const isFiltered = !!activeTag || !!searchQuery.trim();

  // Split active notes into pinned and others
  const pinnedNotes = useMemo(() => {
    if (currentTab === "trash") return [];
    return filteredNotes.filter(n => n.pinned);
  }, [filteredNotes, currentTab]);

  const otherNotes = useMemo(() => {
    if (currentTab === "trash") return filteredNotes;
    return filteredNotes.filter(n => !n.pinned);
  }, [filteredNotes, currentTab]);

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "2.5rem 1.5rem", fontFamily: "var(--font-sans)" }}>
      <h2 className="sr-only">Sleek Notes App</h2>

      {/* Header Container */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: "-0.5px" }}>Notes</h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--color-text-secondary)" }}>
            {notes.filter(n => !n.trashed).length} active notes
          </p>
        </div>
        {!showForm && !editNote && currentTab === "notes" && (
          <button
            onClick={() => setShowForm(true)}
            style={{
              padding: "10px 20px", 
              fontSize: 14, 
              fontWeight: 600,
              display: "flex", 
              alignItems: "center", 
              gap: 8,
              borderRadius: "var(--border-radius-lg)",
              background: "var(--color-text-info)",
              color: "#fff",
              border: "1px solid var(--color-text-info)",
              boxShadow: "0 4px 12px rgba(26, 115, 232, 0.2)",
            }}
          >
            <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> New Note
          </button>
        )}
      </div>

      {/* Create / Edit Form */}
      {(showForm || editNote) && (
        <div style={{ marginBottom: "1.75rem" }}>
          <NoteForm
            initial={editNote}
            onSave={editNote ? handleEdit : handleCreate}
            onCancel={() => { setShowForm(false); setEditNote(null); }}
          />
        </div>
      )}

      {/* Navigation Tabs (Notes vs Trash) */}
      <div style={{ 
        display: "flex", 
        gap: 8, 
        marginBottom: "1.5rem", 
        borderBottom: "1px solid var(--color-border-tertiary)", 
        paddingBottom: 8 
      }}>
        <button
          onClick={() => { setCurrentTab("notes"); setActiveTag(null); }}
          style={{
            background: currentTab === "notes" ? "var(--color-background-info)" : "none",
            color: currentTab === "notes" ? "var(--color-text-info)" : "var(--color-text-secondary)",
            border: "1px solid transparent",
            borderColor: currentTab === "notes" ? "var(--color-border-info)" : "transparent",
            padding: "8px 16px",
            fontWeight: 600,
            fontSize: 13,
            borderRadius: 20,
            gap: 6,
          }}
        >
          <NoteIcon /> Notes
        </button>
        <button
          onClick={() => { setCurrentTab("trash"); setActiveTag(null); }}
          style={{
            background: currentTab === "trash" ? "var(--color-background-info)" : "none",
            color: currentTab === "trash" ? "var(--color-text-info)" : "var(--color-text-secondary)",
            border: "1px solid transparent",
            borderColor: currentTab === "trash" ? "var(--color-border-info)" : "transparent",
            padding: "8px 16px",
            fontWeight: 600,
            fontSize: 13,
            borderRadius: 20,
            gap: 6,
          }}
        >
          <TrashIcon /> Trash
        </button>
      </div>

      {/* Toolbar (Search & Sort) */}
      <div style={{ display: "flex", gap: 12, marginBottom: "1.25rem", flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 240 }}>
          <input
            type="text"
            placeholder={currentTab === "trash" ? "Search trash…" : "Search notes or tags…"}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ width: "100%", fontSize: 14, padding: "10px 14px 10px 38px", boxSizing: "border-box" }}
          />
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", pointerEvents: "none" }}>
            <SearchIcon />
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <label htmlFor="sort-select" style={{ fontSize: 13, color: "var(--color-text-secondary)", fontWeight: 600, whiteSpace: "nowrap" }}>
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
            style={{ padding: "9px 12px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="updated">Recently Updated</option>
            <option value="alphabetical">Title (A-Z)</option>
          </select>
        </div>

        {isFiltered && (
          <button
            onClick={() => { setActiveTag(null); setSearchQuery(""); }}
            style={{ padding: "9px 16px", fontSize: 13, fontWeight: 500, color: "var(--color-text-secondary)" }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Empty Trash Button */}
      {currentTab === "trash" && filteredNotes.length > 0 && (
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1rem" }}>
          <button
            onClick={handleEmptyTrash}
            style={{
              padding: "8px 16px",
              fontSize: 12,
              fontWeight: 600,
              color: "var(--color-text-danger)",
              border: "1px solid var(--color-text-danger)",
              background: "none",
              borderRadius: "var(--border-radius-md)",
            }}
          >
            Empty Trash
          </button>
        </div>
      )}

      {/* Tags Filter list */}
      {currentTab === "notes" && allTags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1.75rem" }}>
          {allTags.map(([tag, count]) => (
            <span
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 500,
                background: activeTag === tag ? getTagColor(tag).border : getTagColor(tag).bg,
                color: activeTag === tag ? "#fff" : getTagColor(tag).text,
                border: `1px solid ${getTagColor(tag).border}`,
                cursor: "pointer", userSelect: "none", transition: "all 0.15s",
              }}
            >
              #{tag}
              <span style={{ opacity: 0.65, fontWeight: 400, fontSize: 10 }}>{count}</span>
            </span>
          ))}
        </div>
      )}

      {/* Main List Rendering */}
      {filteredNotes.length === 0 ? (
        <EmptyState filtered={isFiltered} isTrashTab={currentTab === "trash"} />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Pinned Notes Grid */}
          {pinnedNotes.length > 0 && (
            <div>
              <h4 style={{ margin: "0 0 10px 4px", fontSize: 11, fontWeight: 700, color: "var(--color-text-tertiary)", letterSpacing: "1px", textTransform: "uppercase" }}>
                Pinned ({pinnedNotes.length})
              </h4>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
                {pinnedNotes.map(note => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={handleTrash}
                    onEdit={(n) => { setEditNote(n); setShowForm(false); }}
                    onTogglePin={togglePin}
                    isTrashTab={false}
                    sortOrder={sortOrder}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Other Notes Grid */}
          {otherNotes.length > 0 && (
            <div>
              {pinnedNotes.length > 0 && (
                <h4 style={{ margin: "0 0 10px 4px", fontSize: 11, fontWeight: 700, color: "var(--color-text-tertiary)", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Others ({otherNotes.length})
                </h4>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
                {otherNotes.map(note => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={handleTrash}
                    onEdit={(n) => { setEditNote(n); setShowForm(false); }}
                    onTogglePin={togglePin}
                    onRestore={handleRestore}
                    onPermanentDelete={handlePermanentDelete}
                    isTrashTab={currentTab === "trash"}
                    sortOrder={sortOrder}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Export Toolbar (Only on main tab) */}
      {currentTab === "notes" && notes.filter(n => !n.trashed).length > 0 && (
        <div style={{ 
          marginTop: "3rem", 
          paddingTop: "1.5rem", 
          borderTop: "1px solid var(--color-border-tertiary)", 
          display: "flex", 
          justifyContent: "center", 
          gap: 12 
        }}>
          <button 
            onClick={exportJSON} 
            style={{ padding: "8px 16px", fontSize: 13, fontWeight: 500, color: "var(--color-text-secondary)" }}
          >
            Export JSON
          </button>
          <button 
            onClick={exportTXT} 
            style={{ padding: "8px 16px", fontSize: 13, fontWeight: 500, color: "var(--color-text-secondary)" }}
          >
            Export TXT
          </button>
        </div>
      )}
    </div>
  );
}
