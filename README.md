# InviteEdit AI — starter prototype

A Next.js UI starter for a wedding invitation video text-replacement workflow.

## Run locally
1. Install Node.js 20+.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Current capabilities
- Upload MP4, MOV or WebM in the browser.
- Preview the original video.
- UI area for OCR-detected text and corrected replacement values.
- API integration points for scan and export.

## Important: not yet a complete AI editor
The scan endpoint currently returns no detections, and export is intentionally not implemented.
A production version needs:
1. FFmpeg worker to sample frames and preserve audio.
2. OCR service to detect text, bounding boxes, timestamps and confidence.
3. Tracking to follow text across frames and identify animation.
4. Background reconstruction/inpainting to remove burned-in text.
5. Typography matching and motion recreation for replacement text.
6. Render queue, storage, progress updates and MP4 export.

Text baked into complex animated scenes may not be perfectly recoverable. Keep the original source project when available and only process videos you own or have permission to edit.
