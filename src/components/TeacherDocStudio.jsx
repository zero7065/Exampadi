// TeacherDocStudio — upload document photos (or images), get an AI analysis,
// then turn that analysis into a ready-to-teach lesson note plan.
import { useRef, useState } from "react";
import { analyzeDocument, generateTeacherLessonPlan, getLastAIError } from "../lib/ai";
import { useToast } from "./Toast";
import { Upload, Sparkles, FileText, Loader2, Image as ImageIcon, X } from "lucide-react";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export default function TeacherDocStudio({ schoolId, classId, subject = "General", studentCount = 30 }) {
  const { toast } = useToast();
  const [images, setImages] = useState([]);
  const [subj, setSubj] = useState(subject);
  const [instruction, setInstruction] = useState("");
  const [busy, setBusy] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [lesson, setLesson] = useState(null);
  const fileRef = useRef(null);

  async function onFiles(e) {
    const files = Array.from(e.target.files || []).slice(0, 3);
    if (!files.length) return;
    try {
      const urls = await Promise.all(files.map(fileToDataUrl));
      setImages(urls);
      setAnalysis("");
      setLesson(null);
    } catch {
      toast({ message: "Could not read that file", type: "error" });
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  async function analyze() {
    if (!images.length) { toast({ message: "Upload at least one document image first", type: "info" }); return; }
    setBusy(true);
    setAnalysis("");
    setLesson(null);
    try {
      const text = await analyzeDocument({
        images,
        subject: subj,
        instruction: instruction || "Analyze this document for exam prep.",
      });
      const err = getLastAIError();
      if (err && Date.now() - err.time < 15000) throw new Error(err.message);
      setAnalysis(text || "No analysis returned.");
      toast({ message: "Document analyzed", type: "success" });
    } catch (e) {
      toast({ message: e.message || "Analysis failed", type: "error" });
    } finally {
      setBusy(false);
    }
  }

  async function makeLesson() {
    if (!analysis) { toast({ message: "Analyze a document first", type: "info" }); return; }
    setBusy(true);
    try {
      const plan = await generateTeacherLessonPlan({
        teacherId: "teacher",
        teacherName: "Teacher",
        classId: classId || "",
        schoolId: schoolId || "",
        subject: subj,
        topic: instruction || subj,
        durationMinutes: 45,
        studentCount: Number(studentCount) || 30,
        exam: "JAMB",
        curriculumFocus: analysis.slice(0, 1600),
        objectives: [],
        activities: "",
      });
      const err = getLastAIError();
      if (err && Date.now() - err.time < 15000) throw new Error(err.message);
      setLesson(plan || null);
      toast({ message: "Lesson note generated", type: "success" });
    } catch (e) {
      toast({ message: e.message || "Lesson generation failed", type: "error" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="glass-card p-5 mt-2">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={18} className="text-accent" />
        <h2 className="font-black text-text">Document analysis &amp; lesson notes</h2>
      </div>
      <p className="text-xs text-text-muted mb-3">
        Upload up to 3 photos of class notes, textbook pages or past questions. The AI reads them, then builds a lesson note plan you can teach from.
      </p>

      <div className="grid sm:grid-cols-2 gap-2 mb-3">
        <label className="text-xs font-bold text-text-muted">
          Subject
          <select value={subj} onChange={(e) => setSubj(e.target.value)} className="input-field mt-1">
            {["General", "Use of English Language", "Mathematics", "Physics", "Chemistry", "Biology", "Economics", "Government"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-bold text-text-muted">
          Focus / instruction
          <input value={instruction} onChange={(e) => setInstruction(e.target.value)} placeholder="e.g. Explain photosynthesis for SS2" className="input-field mt-1" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <button onClick={() => fileRef.current?.click()} className="btn-secondary text-xs px-3 py-2 inline-flex items-center gap-1.5">
          <Upload size={14} /> Upload document / images
        </button>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={onFiles} />
        {images.map((src, i) => (
          <span key={i} className="relative inline-block">
            <img src={src} alt={`page ${i + 1}`} style={{ width: 54, height: 54, objectFit: "cover", borderRadius: 8, border: "1px solid var(--border)" }} />
            <button onClick={() => setImages((prev) => prev.filter((_, j) => j !== i))} aria-label="Remove image" style={{ position: "absolute", top: -6, right: -6, background: "var(--danger)", color: "#fff", border: "none", borderRadius: 999, width: 18, height: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <X size={11} />
            </button>
          </span>
        ))}
        {!images.length && <span className="text-[11px] text-text-muted inline-flex items-center gap-1"><ImageIcon size={12} /> No images yet</span>}
      </div>

      <div className="flex gap-2 flex-wrap">
        <button onClick={analyze} disabled={busy || !images.length} className="btn-primary text-xs px-4 py-2 inline-flex items-center gap-1.5">
          {busy ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />} Analyze
        </button>
        <button onClick={makeLesson} disabled={busy || !analysis} className="btn-secondary text-xs px-4 py-2 inline-flex items-center gap-1.5">
          {busy ? <Loader2 size={14} className="animate-spin" /> : <FileText size={14} />} Generate lesson note
        </button>
      </div>

      {analysis && (
        <div className="mt-3 p-3 rounded-xl" style={{ background: "var(--bg-3)" }}>
          <div className="text-xs font-black text-text-muted mb-1 uppercase tracking-widest">AI analysis</div>
          <div className="text-sm text-text whitespace-pre-wrap" style={{ lineHeight: 1.6 }}>{analysis}</div>
        </div>
      )}

      {lesson && (
        <div className="mt-3 p-3 rounded-xl" style={{ background: "var(--bg-3)" }}>
          <div className="text-xs font-black text-text-muted mb-1 uppercase tracking-widest">Lesson note plan</div>
          <pre className="text-xs text-text whitespace-pre-wrap" style={{ fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.5 }}>{JSON.stringify(lesson, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}