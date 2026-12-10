import type { GuideText } from "./guides";

export const guidesEn: Record<string, GuideText> = {
  "how-to-compress-pdf": {
    title: "How to reduce PDF file size without losing quality",
    description: "What makes PDFs large, which compression level to choose, and how to get under email and upload limits.",
    body: `Getting an “attachment too large” error, or hitting a form's “maximum 5 MB” limit, happens all the time. The good news is that most PDFs can be made several times smaller without losing anything you'd notice. The first step is understanding what makes the file big.

## What makes a PDF large?

A PDF made only of text is usually tiny; even a 50-page report rarely passes a few hundred kilobytes. What really adds weight is:

- **High-resolution images.** A single page photographed with a phone or scanned at 600 DPI can be several megabytes.
- **Scanned documents.** Every scanned page is really a photo. A 20-page scan easily reaches 30–40 MB.
- **Embedded fonts.** Custom fonts embedded in full can add hundreds of kilobytes each.
- **Leftover data.** Some programs leave edit history, thumbnails and unused objects in the file.

## Which compression level should I choose?

[Compress PDF](/compress-pdf) has three levels, each designed for a different need.

### Light

Doesn't touch images. It tidies the file structure, merges duplicate data and removes unused objects. It's lossless. Choose it for official archive copies or when print quality matters. Savings are usually 5 to 30 percent.

### Recommended

Reduces images to a resolution you won't notice on screen or in normal printing. It's the right choice for most documents. Scanned and photo-heavy files often shrink by 50 to 80 percent.

### Maximum

Aims for the smallest possible file. Images may look slightly soft up close, but text stays readable. Ideal for forms with strict size limits.

## On your device or in the cloud?

In PDFixx you can compress in two places. **On-device** compression never sends your file anywhere, which makes it the safest option for confidential documents. With strong compression, though, pages are turned into images, so the text can no longer be selected or searched.

**Cloud** compression sends the file over an encrypted connection to a secure server and deletes it afterwards. It optimizes images one by one, so the text stays selectable. Pick cloud if you'll need to search or copy text later.

## Step by step

1. Open [Compress PDF](/compress-pdf) and choose your file.
2. Pick a level. If you're not sure, start with Recommended.
3. Choose where to process it.
4. Press “Compress”. The result shows the old and new size and the percentage saved.
5. If it's still not small enough, try the same file again at Maximum.

## Common size limits

- Gmail and most email services limit attachments to around 20–25 MB.
- Application portals at universities and government offices often allow 2 to 10 MB per file.
- Messaging apps accept large documents, but smaller files open much faster for the recipient.

## What if the file is still too big?

- **Remove pages you don't need.** Use [Split PDF](/split-pdf) to keep only the necessary pages.
- **Scan at the right resolution.** 200–300 DPI is plenty for documents; 600 DPI creates files four times larger for no real gain.
- **Shrink photos first.** If you're building a PDF from photos, shrink them with [Compress Photos](/compress-image) before converting.
- **Send it in two parts.** If the limit is per file, splitting the document in two is also a valid solution.

## Summary

In most cases Recommended makes a file small enough to send while keeping it sharp. Compress confidential documents on your device, and use the cloud when the text must stay selectable. The biggest win usually comes from scanning at the right resolution in the first place.`,
  },

  "how-to-merge-pdf": {
    title: "How to merge PDF files: a step-by-step guide",
    description: "The fastest way to combine several PDFs into one, tips for ordering pages, and what to do after merging.",
    body: `Sending a CV, diploma and reference letter as a single file for a job application, forwarding a month of invoices to your accountant, or putting separately scanned pages back together: all of these come down to merging PDFs. This guide shows you how to do it in seconds without losing quality.

## Why merge?

Sending five separate attachments makes life harder for you and the recipient. They open in the wrong order, one gets missed, and the email becomes messy. A single PDF:

- Is read in the right order,
- Downloads and archives with one click,
- Meets the “upload one file” rule of application portals.

## Step by step

1. Open [Merge PDF](/merge-pdf).
2. Choose your files or drag them onto the page. Add as many as you like, and more later with “Add PDFs”.
3. Hold and drag the files to put them in order. They're merged top to bottom, so the first file becomes the start of the document.
4. Check the total page count and size at the bottom.
5. Press “Merge PDFs” and download the result.

## Are my files uploaded?

No. In PDFixx, merging runs entirely inside your browser. Your files never leave your device; you can even disconnect from the internet and the merge still finishes. That makes it safe for personal files like IDs, contracts or medical records.

Pages aren't re-processed during merging; they're copied as they are. Text stays selectable, links keep working and image resolution doesn't change.

## Tips for ordering

- **Number your file names.** Names like “01-cv.pdf” and “02-diploma.pdf” make ordering easy.
- **Add a cover page.** For long files, a first page listing the contents helps the recipient.
- **Take only the pages you need.** If you only need part of a file, extract those pages first with [Split PDF](/split-pdf).

## Merging password-protected PDFs

Some files, like bank statements, are password-protected. When you add one, PDFixx asks for the password once and still opens the file in your browser. The merged file isn't encrypted; if needed, protect it again with [Protect PDF](/protect-pdf).

## After merging

“Continue with this file” on the result screen lets you move to other tools without uploading again:

- [Add page numbers](/add-page-numbers): numbering runs continuously through the merged file.
- [Compress PDF](/compress-pdf): files with scanned pages can be large.
- [Sign PDF](/sign-pdf): sign the last page of an application.
- [Organize pages](/organize-pdf): move individual pages if something is out of order.

## Frequently asked questions

### How many files can I merge?

There's no fixed limit. Your device's memory sets it; modern computers and phones handle hundreds of pages and hundreds of megabytes without trouble.

### What about pages of different sizes?

Each page keeps its own size. A4 and Letter pages can sit side by side in the same document, and PDF readers display them without problems.

### Does it work on a phone?

Yes. The site works fully in mobile browsers. If you merge often, our iOS app does the same job offline.`,
  },

  "how-to-sign-pdf": {
    title: "How to sign a PDF without printing it, and when it's legally valid",
    description: "How to sign a PDF in seconds, and the difference between a drawn signature and a qualified electronic signature.",
    body: `You no longer need to print, sign, scan and send back a contract. You can sign a PDF in seconds from your phone or computer. This guide covers how to do it, and which kind of signature is valid where.

## Step by step

1. Open [Sign PDF](/sign-pdf) and choose the document.
2. Tap “New signature” and draw it. Drawing with a finger on a phone looks much more natural than drawing with a mouse.
3. Drag the signature into place and pull its corner to resize it.
4. If every page needs initials, turn on “Apply to all pages”.
5. Press “Sign” and download the signed PDF.

Your signature is saved in this browser so you don't have to draw it again next time. Neither your signature nor your document is sent to any server.

## Tips for a good-looking signature

- Sign at the same speed you would on paper, in one motion. Slow signatures look shaky.
- Use the whole drawing area; scaling down always looks better than scaling up.
- Place the signature just above the signature line, lightly touching it.
- Dark blue or black looks most natural on printed documents.

## Is a drawn signature legally valid?

It depends on the document and the country. Electronic signatures generally fall into three groups.

### Simple electronic signature

A signature drawn on or pasted into a PDF belongs here. It's accepted for the vast majority of everyday paperwork: leases, school permission slips, quote approvals and internal forms. In the United States, the ESIGN Act and UETA generally give electronic signatures the same legal effect as handwritten ones for most transactions.

### Advanced and qualified electronic signatures

In the European Union, the eIDAS regulation defines advanced and qualified electronic signatures. A **qualified electronic signature** is created with a certificate from a qualified trust service provider and has the same legal effect as a handwritten signature in every EU country. In Turkey, the Electronic Signature Law No. 5070 gives the same status to a “secure electronic signature”, usually used with a USB token or a mobile signature from a phone operator.

Certain transactions, such as property transfers or notarized deeds, have their own formal requirements in most countries and can't be completed with an ordinary electronic signature.

### Which one should I use?

- If the other party just says “sign and send it back”, a drawn signature is almost always enough.
- Some government filings, tenders and official correspondence require a qualified signature, and usually say so on the submission page.
- When in doubt, ask the other party which kind they accept.

## Protecting the signed document

To make a signed document harder to alter:

- Lock it with a password using [Protect PDF](/protect-pdf).
- If you're sending copies of IDs, add “For X application only” with [Add Watermark](/watermark-pdf).
- Keep a copy of exactly what you sent.

## Frequently asked questions

### Can several people sign the same document?

Yes. You sign and send it, and the other party adds their signature with the same tool. Each signature is placed separately.

### Could someone else use my signature?

Your signature is stored only in this browser. If you use a shared computer, delete your saved signature when you're done.`,
  },

  "how-to-convert-pdf-to-word": {
    title: "How to convert a PDF to an editable Word document",
    description: "How to turn a PDF into an editable Word file, what to watch for with scanned documents, and how to tidy up afterwards.",
    body: `When all you have left of a document is the PDF, retyping it is the first thing that comes to mind. There's no need: you can turn a PDF into an editable Word (DOCX) document in seconds. This guide explains how to get a good result.

## There are two kinds of PDF

Conversion quality depends on how the PDF was made.

- **Digital PDFs** are created with “Save as PDF” from Word, Excel or a web page. They contain real text you can select with your mouse, and they convert to Word very well.
- **Scanned PDFs** are photos of paper. They contain an image of text, not text. They need text recognition (OCR) before they can become a Word document.

To tell which one you have, try selecting a word in the PDF. If you can, it's digital; if you can't, it's a scan.

## Step by step

1. Open [PDF to Word](/pdf-to-word) and choose your file.
2. Pick the document's language. For scans, this makes sure accented letters are recognized correctly.
3. Press “Convert”. The file is converted on a secure server and deleted afterwards.
4. Download the DOCX file and open it in Word, Pages, LibreOffice or Google Docs.

## What's kept

- Paragraphs, headings and text styles (bold, italic, size)
- Tables, as Word tables
- Images, as separate objects
- Bulleted and numbered lists
- Page layout and margins

## What to check after converting

No converter copies every document perfectly. Small fixes may be needed when there are:

- **Multi-column pages.** Magazine or newspaper layouts sometimes split into separate text boxes.
- **Headers and footers.** These sometimes arrive as normal text; move them into the header area in Word.
- **Rare fonts.** A font that isn't on your computer is replaced with a similar one.
- **Form fields.** Fillable PDF forms become plain text.

Turning on “Show formatting marks” in Word makes stray spaces and line breaks easy to spot.

## Better results with scanned documents

- Scans should be sharp and straight. Skewed or blurry pages are recognized poorly.
- If you're photographing a document with your phone, [Scan Document](/scan-to-pdf) fixes the perspective and boosts contrast.
- If you only need a searchable PDF and don't need to edit, [OCR](/ocr-pdf) may suit you better; it doesn't change how the document looks.

## After editing

When you're done editing, turn it back into a PDF with [Word to PDF](/word-to-pdf), then [sign](/sign-pdf) or [compress](/compress-pdf) it.

## Frequently asked questions

### Can I convert a password-protected PDF?

Yes, if you know the password; the tool asks for it. Files whose password you don't know can't be converted.

### Is it free?

Yes. You can use the cloud tools a number of times for free every day, and the count resets the next day.`,
  },

  "how-to-scan-documents-with-phone": {
    title: "How to scan documents with your phone: tips for scanner-quality PDFs",
    description: "How to make flat, readable and small PDF scans with your phone's camera.",
    body: `You don't need a scanner to send back a signed form, archive invoices or save lecture notes. Used well, your phone's camera gets close to a desktop scanner. This guide covers what makes a good scan.

## Photo vs. scan

A plain photo of a document usually has skewed edges, shadows, the table in the background and faded text. A scanning tool:

- Finds the document's edges and cuts away the background,
- Corrects the perspective, turning an angled shot into a flat page,
- Boosts contrast so text stands out,
- Places the result on a standard-size PDF page.

## Step by step

1. Open [Scan Document](/scan-to-pdf) on your phone and photograph the document. On a computer you can pick a photo you've already taken.
2. The tool finds the edges automatically. If a corner is off, drag it into place.
3. Pick a filter: **Enhance** or **B&W** for text documents, **Original** for color documents.
4. Add more pages and check their order.
5. Create and download the PDF.

Everything happens on your phone; your photos aren't uploaded anywhere.

## Seven tips for a better scan

1. **Use a dark, flat surface.** White paper on a dark table makes edge detection nearly perfect.
2. **Daylight is best.** Shoot near a window in indirect light.
3. **Watch your shadow.** With the light behind you, your phone and hand cast shadows on the page. Get the light from the side.
4. **Turn the flash off.** Flash reflects off glossy paper and washes out the middle of the page.
5. **Hold the phone parallel to the page.** The tool fixes perspective, but straight-on shots are sharpest.
6. **Flatten curled pages.** Gently pressing the edges of book and notebook pages keeps lines straight.
7. **Wait for focus.** Tap the screen and let the text sharpen before you shoot.

## Which filter should I choose?

- **Original:** for documents with photos, color charts or colored stamps.
- **Enhance:** the best choice for most documents. Whitens the background and keeps colors.
- **Gray:** when color isn't needed but shading matters.
- **B&W:** for plain text. The most readable result and the smallest file.

## After scanning

- Run the PDF through [OCR](/ocr-pdf) to make its text searchable.
- If the file is large, shrink it with [Compress PDF](/compress-pdf).
- If you scanned a form, sign it with [Sign PDF](/sign-pdf) and send it back.
- Gather receipts and invoices into one file at the end of the month with [Merge PDF](/merge-pdf).

## Frequently asked questions

### Is it safe to scan my ID card?

Scanning happens on your phone, so the image never reaches a server. When sending a copy of your ID to someone, we still recommend adding a [watermark](/watermark-pdf) stating its purpose.

### Can I put several pages in one PDF?

Yes. Add pages one after another, set their order and save them all as one PDF.`,
  },

  "how-to-convert-dwg-to-pdf": {
    title: "How to convert DWG to PDF without AutoCAD",
    description: "Model space, layouts, paper size, color modes and layers explained, so your drawings become sharp, to-scale PDFs.",
    body: `One of the most common tasks for architects, engineers and drafters is sending a drawing to someone who doesn't have AutoCAD: a client, a site manager, a planning office or a supplier. The format everyone can open is PDF. This guide shows how to turn DWG and DXF files into high-quality PDFs without AutoCAD.

## Why vector PDF matters

There are two ways to turn a drawing into a PDF. **Raster** conversion turns the drawing into a picture; lines pixelate as you zoom and fine detail is lost. **Vector** conversion stores every line, arc and piece of text mathematically. It stays sharp at any zoom, the file is small and text is selectable.

PDFixx's [DWG to PDF](/dwg-to-pdf) produces vector PDFs. It supports DWG, DXF and DWF files saved by AutoCAD 2.5 through 2025.

## Model space or layout?

In AutoCAD a drawing lives in two kinds of space:

- **Model space** is the unlimited area where you draw at real scale. Converting it shows the whole drawing on one page.
- **Layouts** are sheets that define how the drawing is printed: title block, scale, viewports and notes.

The tool offers three options:

- **Saved layout:** converts whichever tab the file was saved in.
- **Model space:** takes the whole drawing, regardless of sheets.
- **All layouts:** turns each sheet into its own PDF page. Best for multi-sheet projects.

## Paper size and fit

“From drawing” uses the paper size defined in the layout, so the scale you set up is kept. When converting model space, pick a size such as A3 or A1 and turn on **Fit to page** to center the drawing on the sheet.

## Color mode

- **Color:** keeps layer colors as they are. Best for on-screen review.
- **Grayscale:** turns colors into shades of gray, keeping contrast on black-and-white printers.
- **Black & white:** makes every line black. The best fix for yellow and light green lines that vanish on white paper, and the standard look for technical prints.

## Keeping layers

With **Keep layers** on, AutoCAD layers become PDF layers. In readers such as Acrobat Reader you can switch furniture, electrical or dimension layers on and off from the Layers panel, which is handy when sharing one PDF with several disciplines.

## Checklist before converting

1. **Bind external references.** Xrefs live in separate files and can't be included. Use “Bind” in AutoCAD to embed them.
2. **Clean up the drawing.** AUDIT and PURGE remove broken and unused objects, shrinking the file and speeding up conversion.
3. **Check your sheets.** Make sure each layout's viewports are at the right scale.
4. **Mind your fonts.** Custom SHX fonts may not be available on the conversion server and will be replaced with a similar font.

## Step by step

1. Open [DWG to PDF](/dwg-to-pdf) and choose your file.
2. Pick what to convert: Saved layout, Model space or All layouts.
3. Set the paper size, color mode and layer option.
4. Press “Convert” and download the PDF.

Your file is processed on a secure server and deleted afterwards.

## Other CAD conversions

- For DXF files, [DXF to PDF](/dxf-to-pdf) offers the same options.
- To show a drawing on a website or in a presentation, [CAD to Image](/dwg-to-image) gives you PNG, JPG or SVG.
- Before sending a multi-sheet PDF, you can [compress](/compress-pdf) it or [add page numbers](/add-page-numbers).`,
  },

  "how-to-reduce-photo-size": {
    title: "How to reduce photo file size and meet KB limits",
    description: "Why photos are so large, the difference between compressing and resizing, and how to meet upload limits.",
    body: `An application form says “photo must be under 200 KB”, but the photo on your phone is 4 MB. Or you're emailing dozens of photos and hitting the attachment limit. This guide shows how to make photos smaller without visible quality loss.

## Why are photos so large?

Phones today shoot between 12 and 48 megapixels. A 12-megapixel photo is 4032 × 3024 pixels, more than 12 million dots. That's enough to print a poster. A photo shown on a phone screen or a web page needs only a small fraction of that.

Two things determine file size:

- **Pixel count (resolution):** how many dots the photo is made of.
- **Compression quality:** how efficiently each dot's information is stored.

## Compressing vs. resizing

**Compressing** makes the file smaller without changing the pixel count. It stores details your eye doesn't notice more efficiently, and the photo keeps the same dimensions.

**Resizing** reduces the pixel count. Bringing the long edge of a 4032-pixel photo down to 1600 pixels cuts the total number of pixels by about 84 percent, and you still won't see a difference on phone or computer screens.

The best results come from using both.

## Compressing photos step by step

1. Open [Compress Photos](/compress-image) and choose your photos. You can process dozens at once.
2. Pick a level:
   - **High quality:** practically no visible difference.
   - **Balanced:** recommended for sharing.
   - **Smallest:** for email and form uploads.
3. If you have a specific limit, choose **Target size** and type the KB value. Every photo is brought under it.
4. Press “Compress” and download the results one by one or as a ZIP.

Everything happens in your browser; your photos aren't uploaded anywhere.

## Resizing step by step

1. Open [Resize Photos](/resize-image).
2. Choose how to resize: **Percent**, **Pixels** or **Long edge**.
3. Enter the value. The aspect ratio is always kept.
4. Press “Resize”.

## Which size should I use?

- **Websites and blogs:** long edge 1600–2000 pixels.
- **Email and messaging:** long edge 1280–1600 pixels.
- **Profile photos:** most sites want a 400–800 pixel square.
- **Official application photos:** use exactly what the form asks for; pixel and KB limits are often given together.
- **Printing:** don't shrink. A 4 × 6 inch print needs about 1800 × 1200 pixels.

## A quick note on formats

- **JPG** is the most common and efficient format for photos.
- **PNG** is lossless; it suits screenshots, logos and images with text, but makes very large photo files.
- **WebP** usually gives smaller files than JPG at the same quality and opens in every modern browser.

## Sending photos as a PDF

If you need to send several photos as one file, shrink them first, then create a single PDF with [Photo to PDF](/jpg-to-pdf). For photos of documents, [Scan Document](/scan-to-pdf) crops the edges and sharpens the text for a far more readable result.`,
  },

  "how-to-make-scanned-pdf-searchable": {
    title: "How to make a scanned PDF searchable with OCR",
    description: "How OCR turns scanned documents into searchable, copyable PDFs, and how to get the most accurate results.",
    body: `You press Ctrl+F in a PDF and nothing is found. You try to select text and the whole page highlights like an image. That means the document was scanned. The fix is called OCR.

## What is OCR?

OCR (optical character recognition) recognizes the letters in an image and turns them into real text. In a scanned PDF each page is just a photo. OCR finds every word in that photo and adds an invisible text layer behind the page.

The document looks exactly the same, but now you can:

- Search for words with Ctrl+F,
- Select and copy text,
- Have screen readers read it aloud,
- Find the document by its contents with your computer's search.

## Step by step

1. Open [OCR](/ocr-pdf) and choose your scanned PDF.
2. Pick the document's language: English, Turkish or both.
3. Press “Recognize text”. The file is processed on a secure server and deleted afterwards.
4. Download the searchable PDF and test it by searching for a word with Ctrl+F.

## Why language matters

The OCR engine uses the word and letter patterns of a language to recognize characters. Choosing the right language helps it tell similar letters apart and get accented characters right. If a document mixes two languages, use **both**.

## Scanning tips for better accuracy

- **Resolution:** 300 DPI is ideal for text. Below 150 DPI small letters get misread; 600 DPI makes the file bigger without much gain.
- **Straightness:** lines can get mixed up on skewed pages. If you scan with your phone, [Scan Document](/scan-to-pdf) corrects the perspective.
- **Contrast:** faded photocopies and colored paper are harder. The B&W or Enhance filter improves accuracy.
- **Cleanliness:** coffee stains, handwritten notes and stamps can make nearby text harder to recognize.

## Limits of OCR

- **Handwriting:** OCR is built for printed text. It may partly work on very neat handwriting, but it isn't reliable.
- **Complex layouts:** in multi-column pages and tables the reading order can sometimes get mixed up.
- **Poor quality:** blurry scans and very small print lead to more errors.

For important documents, for example when quoting a contract, check the copied text once by eye.

## What you can do after OCR

- Summarize the document and ask questions with the [PDF Assistant](/ai-pdf-assistant). With a text layer, the assistant can read much longer files.
- Turn it into an editable document with [PDF to Word](/pdf-to-word).
- Move tables into a spreadsheet with [PDF to Excel](/pdf-to-excel).

## OCR or PDF to Word?

Choose **OCR** if you want to keep the document's appearance and just make it searchable. Choose **PDF to Word** if you want to change the text, reformat it or reuse it elsewhere.`,
  },

  "how-to-password-protect-pdf": {
    title: "How to password-protect a PDF and send it safely",
    description: "How PDF encryption works, how to choose a strong password, and how to share it safely.",
    body: `Payslips, medical reports, ID copies, bank statements, client contracts: many documents we email contain personal information. Emails can go to the wrong person, be read in a compromised account or sit on a server for years. A password on the PDF is a simple, effective safeguard.

## How PDF encryption works

When you protect a PDF with a password, its contents are encrypted. Anyone who opens it without the password sees only meaningless data. PDFixx uses **AES-256**, the standard trusted by banks and governments. It can't be broken in any reasonable time with known methods.

Note: some older PDF programs still use 40- or 128-bit RC4 encryption, which is no longer considered secure.

## Step by step

1. Open [Protect PDF](/protect-pdf) and choose your file.
2. Type a password and repeat it.
3. Press “Protect” and download the protected file.

Encryption happens in your browser. Neither your file nor your password is sent to any server.

## Choosing a strong password

AES-256 itself can't be broken; the weak link is the password. Attackers can try common passwords and word lists millions of times a minute.

- **Make it long.** At least 10–12 characters. Length matters more than complexity.
- **Make it unpredictable.** Avoid birthdays, phone numbers, ID digits and names.
- **Use a phrase.** Unrelated words like “Blue-Cat-Monday-Sleeps-42” are easy to remember and very strong.
- **Use a different one per document.** If you reuse a password, one leak opens everything.

## How to share the password

The most common mistake is sending the encrypted file and its password in the same email, which defeats the purpose. Instead:

- Send the file by email and the password by text message or phone.
- Agree on a password scheme in advance with people you send documents to regularly.
- If you sent the password in a messaging app, delete the message once the file has been opened.

## What if I forget the password?

The file can't be opened. That's the nature of strong encryption: nobody without the password, including you, can open it. So:

- Keep an unencrypted copy somewhere safe.
- Save the password in a password manager such as iCloud Keychain, Bitwarden or 1Password.

## Removing the password

To remove protection from a file whose password you know, use [Unlock PDF](/unlock-pdf). It doesn't crack passwords; it asks for the one you know and creates an unlocked copy. It's handy for archiving monthly bank statements that arrive password-protected.

## Extra precautions

- Add a [watermark](/watermark-pdf) to ID copies stating who they were given to and why.
- Remove pages you don't want to share with [Split PDF](/split-pdf) before sending.
- For confidential documents, prefer tools that run in your browser and never upload your files.`,
  },

  "how-to-summarize-pdf-with-ai": {
    title: "How to summarize a PDF with AI: asking the right questions",
    description: "How to get good summaries of long contracts, reports and papers with AI, and the limits to keep in mind.",
    body: `A 40-page contract, a 100-page report, a paper in another language: reading them end to end takes hours. An AI-powered PDF assistant tells you what they say in minutes. To get good results, though, you need to ask the right questions and know the tool's limits.

## What can the PDF Assistant do?

The [PDF Assistant](/ai-pdf-assistant) uses Anthropic's Claude and can:

- **Summarize:** explain the main idea in a few paragraphs.
- **List key points:** dates, amounts, obligations and deadlines.
- **Translate:** the whole document or specific pages, into the language you choose.
- **Explain simply:** turn legal or technical language into plain words.
- **Answer questions:** about anything in the document, with links to the page where the information appears.

Besides the text, it reads tables, stamps and images from the page itself.

## How to ask good questions

The clearer you are about what you want, the better the answer.

- Vague: “Tell me about this contract.”
- Better: “What are my obligations as the tenant in this lease? What happens if I move out early?”

Some example questions:

- “Is anything being asked of me in this document? What's the deadline?”
- “List the payment terms and late fees point by point.”
- “Summarize the conclusion of this report in three sentences.”
- “Is there anything unusual in this contract that I should pay attention to?”
- “Translate pages 5 and 6 into English.”

## How to verify answers

AI is a powerful helper, but it can make mistakes, especially with numbers, dates and legal details:

- Tap the **page links** in the answer to check the source yourself.
- Read the relevant clause in the document before making an important decision.
- Don't treat the assistant as a substitute for professional legal, medical or financial advice.

## Scanned documents

The assistant can read scanned pages without a text layer directly from the image, but those files must be under 7 MB. For longer scans, run them through [OCR](/ocr-pdf) first; with a text layer the assistant can read hundreds of pages.

## Privacy

To answer, the document's content and your questions are sent over an encrypted connection to Claude. The PDFixx server doesn't store your document. Before you start, a consent screen explains this clearly.

For highly confidential documents, such as trade secrets or other people's personal data, make sure you follow your organization's rules on AI use.

## Keeping the answer

You can copy the answer or **save it as a PDF**. The saved PDF includes the document name, the date and a note that it was generated by AI, which is handy for meeting prep or a summary to share with your team.

## Usage limit

You get a number of free questions on the site every day, and they reset daily. If you use it often, Pro in our iOS app offers a higher daily limit.`,
  },

  "how-to-split-pdf": {
    title: "How to split a PDF: separating and extracting pages",
    description: "How to split a PDF by range, pull out specific pages, or turn every page into its own file.",
    body: `When you need to send only one section of a 100-page report, break a batch scan into separate files, or cut a large PDF to fit an email limit, what you need is to split the PDF. This guide covers four ways to split and when to use each.

## Four ways to split

[Split PDF](/split-pdf) has four modes:

### 1. By range

Type page ranges separated by commas: “1-3, 5, 8-10”. Each range becomes its own file, so this example produces three files: pages 1–3, page 5 and pages 8–10.

Turn on **“Merge ranges into one file”** to gather all the ranges into one PDF. It's the fastest way to extract a selection of pages from a document.

### 2. Every N pages

Splits the document into equal parts. Type 2 and every two pages become a file. Ideal for batch scans of two-page forms.

### 3. Every page

Each page becomes its own PDF. Handy for sharing slides of a presentation or product pages of a catalog individually.

### 4. Pick pages

You see all pages as thumbnails and tap the ones you want. The selected pages are gathered into one PDF. It's the easiest method when you know a page by its content rather than its number.

## Step by step

1. Open [Split PDF](/split-pdf) and choose your file.
2. Pick a mode.
3. Type ranges or select pages. The number of files it will create appears right below.
4. Press “Split PDF”.
5. Download the files one by one or as a single archive with “Download all (ZIP)”.

Splitting happens in your browser; your file isn't uploaded and page quality doesn't change.

## Real-life examples

- **The signature page:** asked to sign and return only the last page of a 40-page contract? Type “40” in range mode.
- **Batch scans:** ten one-page invoices scanned in a row become ten files with “Every page”.
- **Email limits:** split a 60 MB file into three with “Every N pages” and send them separately, or try [compressing](/compress-pdf) it first.
- **Study notes:** gather only the exam topics from a semester of notes with “Pick pages”.

## Split, organize, merge

PDF tools are more powerful together:

- To reorder or delete some pages, [Organize Pages](/organize-pdf) may suit you better.
- To combine pages from different documents, split first, then use [Merge PDF](/merge-pdf).
- Fix sideways pages with [Rotate PDF](/rotate-pdf).

## Frequently asked questions

### Can I split a password-protected PDF?

Yes. The tool asks for the password once and opens the file in your browser.

### Will the split files be larger than the original?

No. Each file contains only its own pages and the fonts and images those pages need.`,
  },

  "how-to-convert-word-to-pdf": {
    title: "How to convert a Word document to PDF without breaking the formatting",
    description: "How to turn Word documents into PDFs that look the same everywhere, and how to fix common font and layout problems.",
    body: `You carefully designed your CV in Word, but when the recipient opens it the fonts have changed and the pages have shifted. That's because Word documents look different depending on the settings and fonts of the computer that opens them. A PDF looks exactly the same on every device and in every program, which is why sending CVs, letters, proposals and assignments as PDFs is always safer.

## Step by step

1. Open [Word to PDF](/word-to-pdf).
2. Choose your Word document. DOC, DOCX, ODT and RTF files are supported.
3. Press “Convert”.
4. Download the PDF.

Conversion runs on a secure server with a Microsoft Office-compatible engine, and your file is deleted afterwards. Fonts, tables, images, headers, footers, footnotes and page layout are kept.

## Checklist before converting

- **Run a spell check.** Fixing things in a PDF is far more work than in Word.
- **Accept tracked changes.** Open changes and comments can show up in the PDF.
- **Delete blank pages.** Extra line breaks at the end of a document can create an empty page.
- **Check links.** Hyperlinks in Word stay clickable in the PDF.
- **Name the file well.** Something like “Firstname-Lastname-CV.pdf” helps the recipient find it.

## Common problems

### The font looks different

If you used a font you installed yourself, the conversion server may not have it and will substitute a similar one. The fix: in Word, turn on **File > Options > Save > Embed fonts in the file** and save again. Or stick to common fonts like Calibri, Arial or Times New Roman.

### Page breaks move

Instead of pressing Enter repeatedly to start a new page, use **Insert > Page Break**. Page breaks then stay put whichever program opens the document.

### Tables run off the page

For wide tables, switch the page to landscape or choose “AutoFit to window” in the table properties.

## After converting

- **Sign:** sign letters and proposals without printing using [Sign PDF](/sign-pdf).
- **Merge:** combine your CV with diplomas and certificates [into one file](/merge-pdf).
- **Compress:** image-heavy documents can be large; shrink them with [Compress PDF](/compress-pdf).
- **Protect:** [lock documents with a password](/protect-pdf) if they contain personal information.

## Other Office files

You can convert [Excel spreadsheets](/excel-to-pdf) and [PowerPoint presentations](/powerpoint-to-pdf) the same way. To go the other direction and turn a PDF into an editable Word document, use [PDF to Word](/pdf-to-word).

## Frequently asked questions

### Is there a file size limit?

The cloud tools handle files up to 250 MB. Most Word documents are far below that.

### Is it free?

Yes. You can use the cloud tools a number of times for free every day, and the count resets the next day.`,
  },

  "are-online-pdf-tools-safe": {
    title: "Are online PDF tools safe? What to know before you upload",
    description: "The difference between tools that run in your browser and tools that upload to a server, how to tell which is which, and advice for confidential documents.",
    body: `Search for a way to merge or compress a PDF and you'll find dozens of free sites. Most ask you to upload your file. But where does it go, how long is it kept, and who can see it? This guide explains how to keep your files safe when using online PDF tools.

## There are two kinds of online tools

### Tools that run on a server

You upload your file to the site's server, it's processed there and you download the result. Meanwhile your file sits on someone else's computer, at least while it's being processed. Reputable services receive files over encrypted connections and delete them soon after, but you can't verify that yourself.

### Tools that run in your browser

Modern browsers are powerful enough to do work that used to need desktop software. With these tools the site only sends the program to your browser; your file never leaves your computer or phone. For privacy, this is the safest approach.

## How to tell whether a tool uploads your file

- **The offline test:** open the page, disconnect from the internet, then use the tool. If it still finishes, your file isn't being uploaded.
- **Upload progress:** if you see something like “uploading 45%” when you pick a large file, it's going to a server.
- **The privacy policy:** trustworthy sites say clearly which tools send files to a server, how long files are kept and who they're shared with.

## What happens to your files at PDFixx?

Most of our tools run entirely in your browser: merge, split, organize, rotate, on-device compression, sign, watermark, page numbers, protect, unlock, PDF to image, photo compression and resizing, and document scanning. Their pages carry a “Runs in your browser” label.

Some jobs are too heavy for a browser or need specialized software: Word, Excel and PowerPoint conversions, OCR, repair, cloud compression and CAD conversions. These tools send the file over an encrypted connection to a secure conversion server, and the file is deleted after processing. Their pages carry a “Secure cloud” label.

The [PDF Assistant](/ai-pdf-assistant) sends the document's content to Anthropic's Claude so it can answer. We show a consent screen that asks about this clearly before you start. See our [privacy policy](/privacy) for details.

## Advice for confidential documents

1. **Prefer browser-based tools.** This matters most for identity, health, financial and legal documents.
2. **Send only what's needed.** If you only need part of a document converted, extract it first with [Split PDF](/split-pdf).
3. **Encrypt before sending.** Lock documents you email with an AES-256 password using [Protect PDF](/protect-pdf).
4. **Watermark copies.** Add a [watermark](/watermark-pdf) to ID copies stating who they were given to and why.
5. **Check for HTTPS.** Never upload a file to a site without the padlock icon in the address bar.
6. **Follow your organization's rules.** If your workplace has rules about client data, ask which tools you may use.

## Files stored in your browser

PDFixx keeps the files you work on only in this browser's local storage, so you can open them again later. They're never sent to a server and can't be seen from another device. On a shared computer, delete them from [My Files](/files) when you're done.

## Summary

Online tools save time, but it matters where your file goes. Prefer browser-based tools for confidential documents, encrypt files when needed, and choose services that say clearly which tools use a server.`,
  },
};
