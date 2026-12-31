import { useEffect, useRef, useState } from "react";
import { useExperience } from "@/components/site/experience";
import { Eyebrow } from "@/components/site/ui";
import { buildFile, hasPhoto, photoBlob, sniffImage, type Bytes } from "@/lib/vault";

type Picked = { bytes: Bytes; mime: string; url: string };
type Note = { ok: boolean; text: string } | null;

const FILE_NAME = "for-muskan.html";
const MAX_PHOTO_BYTES = 12 * 1024 * 1024;

const fmtBytes = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);
const messageOf = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

/** Shrinks very large photos so the file stays light enough to send and to open on mobile data. */
async function prepareImage(file: File): Promise<File> {
  const supported = /^image\/(jpeg|png|webp)$/.test(file.type);
  if (supported && file.size < 1_500_000) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
    if (!blob || (supported && blob.size >= file.size)) return file;
    return new File([blob], "our-photo.jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

/**
 * The photo tool (open the file with #setup at the end of its address).
 * It puts the one photograph inside a fresh copy of this file and saves that copy.
 * Nothing links here, and the photograph already inside is never shown before midnight.
 */
export default function Setup() {
  const { unlocked, goTo } = useExperience();
  const [inside] = useState(hasPhoto);
  const [picked, setPicked] = useState<Picked | null>(null);
  const [without, setWithout] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note>(null);
  const input = useRef<HTMLInputElement | null>(null);
  const pickedUrl = useRef<string | null>(null);

  // After midnight the photograph inside the file may be shown here too.
  useEffect(() => {
    if (!unlocked || !inside) return;
    let url: string | null = null;
    try {
      const blob = photoBlob();
      if (blob) {
        url = URL.createObjectURL(blob);
        setCurrent(url);
      }
    } catch {
      /* still sealed */
    }
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [unlocked, inside]);

  useEffect(
    () => () => {
      if (pickedUrl.current) URL.revokeObjectURL(pickedUrl.current);
    },
    [],
  );

  const pick = () => input.current?.click();

  const choose = async (file: File) => {
    setBusy(true);
    setNote(null);
    try {
      const prepared = await prepareImage(file);
      const bytes = new Uint8Array(await prepared.arrayBuffer());
      const mime = sniffImage(bytes);
      if (!mime) throw new Error("Only JPEG, PNG or WebP photographs can be used.");
      if (bytes.length > MAX_PHOTO_BYTES) throw new Error("That photograph is larger than 12 MB. Please choose a smaller one.");
      if (pickedUrl.current) URL.revokeObjectURL(pickedUrl.current);
      pickedUrl.current = URL.createObjectURL(new Blob([bytes], { type: mime }));
      setPicked({ bytes, mime, url: pickedUrl.current });
      setWithout(false);
    } catch (err) {
      setNote({ ok: false, text: messageOf(err, "That photograph could not be read. Please try another one.") });
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  const save = () => {
    setBusy(true);
    setNote(null);
    try {
      const file = buildFile(picked ? { bytes: picked.bytes, mime: picked.mime } : without ? null : "keep");
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = FILE_NAME;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setNote({ ok: true, text: `Saved as ${FILE_NAME} (${fmtBytes(file.size)}). That one file is the whole website. If nothing was saved, open this page in Chrome or Safari and try again.` });
    } catch (err) {
      setNote({ ok: false, text: messageOf(err, "The file could not be saved. Please try again.") });
    } finally {
      setBusy(false);
    }
  };

  const keeping = inside && !without && !picked;
  const shown = picked ? picked.url : keeping && unlocked ? current : null;
  const title = picked ? "Ready To Save" : keeping ? "Our Photograph Is Inside" : without ? "Saving Without A Photograph" : "Add Our Photograph";
  const lead = picked
    ? "This picture will be sealed inside the file and shown in the surprise at midnight."
    : keeping
      ? unlocked
        ? "This is the picture showing in the midnight surprise."
        : "It stays hidden until 12:00 AM IST on 1 January 2027, so it is not shown here either."
      : without
        ? "The saved copy will show our initials in the golden frame instead."
        : "Choose the one picture for the midnight surprise. It is sealed inside the file and appears when 2027 begins in India.";

  return (
    <main className="keeper-page">
      <div className="keeper-card glass">
        <Eyebrow>For Krish</Eyebrow>
        <h1 className="h-display">{title}</h1>
        <p className="lead">{lead}</p>

        {shown ? (
          <div className="keeper-frame">
            <img src={shown} alt="Our photograph" />
          </div>
        ) : null}

        <div className="btn-row">
          {picked || keeping || without ? (
            <button type="button" className="btn-gold" onClick={save} disabled={busy}>
              {busy ? "Saving..." : without ? "Save Without Photograph" : "Save The Finished File"}
            </button>
          ) : (
            <button type="button" className="btn-gold btn-lg" onClick={pick} disabled={busy}>
              {busy ? "One moment..." : "Choose Photograph"}
            </button>
          )}
          {picked ? <button type="button" className="btn-ghost" onClick={pick} disabled={busy}>Choose A Different One</button> : null}
          {keeping ? (
            <>
              <button type="button" className="btn-ghost" onClick={pick} disabled={busy}>Replace Photograph</button>
              <button type="button" className="btn-ghost" onClick={() => setWithout(true)} disabled={busy}>Remove Photograph</button>
            </>
          ) : null}
          {without ? <button type="button" className="btn-ghost" onClick={() => setWithout(false)} disabled={busy}>Keep The Photograph</button> : null}
          {!picked && !inside ? <button type="button" className="btn-ghost" onClick={save} disabled={busy}>Save This File Without One</button> : null}
        </div>

        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="keeper-file"
          aria-label="Choose a photograph"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void choose(file);
          }}
        />
        {note ? <p className={note.ok ? "keeper-ok" : "form-error"} role={note.ok ? "status" : "alert"}>{note.text}</p> : null}
        <p className="fine">JPEG, PNG or WebP. Exactly one picture is kept. The saved file replaces this one.</p>
        <button type="button" className="keeper-link" onClick={() => goTo("story")}>← Open the website</button>
      </div>
    </main>
  );
}
