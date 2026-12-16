 "use client";
import { useMemo, useState } from "react";

type Field = { id: string; label: string; value: string; confidence: number };
export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [fields, setFields] = useState<Field[]>([]);
  const [status, setStatus] = useState("Upload a wedding invitation video to begin.");
  const [busy, setBusy] = useState(false);

  const videoTypeOK = useMemo(() => !file || ["video/mp4", "video/quicktime", "video/webm"].includes(file.type), [file]);

  function chooseVideo(f?: File) {
    if (!f) return;
    if (!["video/mp4", "video/quicktime", "video/webm"].includes(f.type)) {
      setStatus("Please choose an MP4, MOV or WebM video.");
      return;
    }
    if (url) URL.revokeObjectURL(url);
    setFile(f);
    setUrl(URL.createObjectURL(f));
    setFields([]);
    setStatus("Video ready. Scan it to identify existing text.");
  }

  async function scan() {
    if (!file) return;
    setBusy(true); setStatus("Scanning is not connected yet.");
    try {
      const body = new FormData(); body.append("video", file);
      const res = await fetch("/api/scan", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Scan failed");
      setFields(data.fields || []);
      setStatus(data.message || "Scan complete. Review detected text.");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Scan service is not configured yet.");
    } finally { setBusy(false); }
  }

  function update(id: string, value: string) {
    setFields(old => old.map(f => f.id === id ? { ...f, value } : f));
  }

  async function exportVideo() {
    setStatus("Export pipeline needs to be connected to OCR, background reconstruction and FFmpeg.");
  }

  return <main className="shell">
    <header className="topbar"><div className="brandMark">IE</div><div><b>InviteEdit</b><span>AI VIDEO TEXT REPLACER</span></div><div className="topTag">BETA WORKSPACE</div></header>
    <section className="hero">
      <div className="eyebrow">WEDDING INVITATION VIDEO WORKFLOW</div>
      <h1>Replace names.<br/><em>Keep the original video.</em></h1>
      <p>Upload an existing invitation, review detected text, enter the new details, then prepare the video for export.</p>
    </section>
    <section className="workspace">
      <div className="panel uploadPanel">
        <div className="panelHead"><div><small>01 / SOURCE</small><h2>Upload video</h2></div><span className="step">01</span></div>
        <label className="dropzone">
          <input type="file" accept="video/mp4,video/quicktime,video/webm" onChange={e => chooseVideo(e.target.files?.[0])}/>
          <div className="uploadIcon">↑</div><b>Choose invitation video</b><span>MP4, MOV or WebM · Local preview</span>
        </label>
        {file && <div className="fileMeta"><span className="fileDot"/><div><b>{file.name}</b><small>{(file.size / 1024 / 1024).toFixed(1)} MB</small></div></div>}
        <button className="primary" disabled={!file || busy || !videoTypeOK} onClick={scan}>{busy ? "Scanning…" : "Scan existing text"} <span>→</span></button>
        <p className="hint">Your video is previewed in this browser. Server-side AI processing is not configured in this starter.</p>
      </div>
      <div className="panel previewPanel">
        <div className="panelHead"><div><small>02 / PREVIEW</small><h2>Original video</h2></div><span className="live">LIVE PREVIEW</span></div>
        <div className="videoStage">
          {url ? <video src={url} controls playsInline /> : <div className="emptyPreview"><div className="play">▶</div><b>Your video preview</b><span>Upload a wedding invitation to see it here.</span></div>}
        </div>
        <div className="statusLine"><span className="statusDot"/>{status}</div>
      </div>
    </section>
    <section className="panel editor">
      <div className="panelHead"><div><small>03 / TEXT REVIEW</small><h2>Detected text & replacements</h2></div><span className="step">03</span></div>
      {fields.length ? <div className="fieldGrid">{fields.map(f => <label className="field" key={f.id}><span>{f.label}</span><input value={f.value} onChange={e => update(f.id, e.target.value)}/><small>Detection confidence: {Math.round(f.confidence * 100)}%</small></label>)}</div> :
        <div className="emptyFields"><b>No text detected yet</b><span>After OCR is connected, detected names, dates, venue and event details will appear here for correction.</span></div>}
      <div className="editorFoot"><span>Review every detected field before export.</span><button className="primary" disabled={!fields.length} onClick={exportVideo}>Prepare edited video <span>→</span></button></div>
    </section>
    <footer>InviteEdit AI <span>·</span> Prototype workspace · Video processing services required for full replacement</footer>
  </main>;
}