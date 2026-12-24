import type { GuideText } from "./guides";

export const moreGuidesEn: Record<string, GuideText> = {
  "how-to-add-page-numbers-to-pdf": {
    title: "How to add page numbers to a PDF: a guide for theses, reports and applications",
    description: "Choosing the position and format of page numbers, skipping the cover page, and numbering front matter separately.",
    body: `Page numbers are a must when you hand in a thesis, share a long report in a meeting or put together an application from dozens of documents. Without them you can't even say “let's look at the table on page 12”. This guide explains how to add page numbers to a PDF and how to meet the most common rules.

## Step by step

1. Open [Page Numbers](/add-page-numbers) and choose your PDF.
2. Pick a position. There are six: top or bottom; left, center or right.
3. Pick a format: just the number (“3”), “Page 3”, or with the total (“3 / 12”).
4. Set the starting number and the text size.
5. Turn on “Skip cover page” if the first page should stay unnumbered.
6. Press “Add numbers” and download the file.

It runs in your browser; your file isn't uploaded.

## Which position and format, when?

- **Bottom center, number only:** the most common choice for theses, essays and formal reports. If your school has a style guide, check it first.
- **Bottom right:** for single-sided business documents, the eye finds the bottom-right corner fastest.
- **“3 / 12”:** in contracts and application files it shows the recipient the document is complete. A missing page is obvious at once.
- **Top corners:** keeps numbers clear of footnotes and footers at the bottom of the page.

## Cover and front matter

Most thesis guides want the cover unnumbered and front matter such as the abstract and table of contents in Roman numerals (i, ii, iii), with the main text starting at 1.

PDFixx doesn't add Roman numerals, but you can get the same result in a few steps:

1. Separate the main text from the front matter with range mode in [Split PDF](/split-pdf).
2. Number the main text starting at 1.
3. Number the front matter in Roman numerals in Word and convert it to PDF, or leave it unnumbered.
4. Put the two parts back together with [Merge PDF](/merge-pdf).

“Start at” helps elsewhere too. If you're sending chapter 5 of a book as a separate file, you can start numbering at 87.

## Numbering merged files

If you've combined several documents into one, add numbers after merging so they run continuously from start to finish. Number first and merge later, and each document restarts at 1. If that's not what you want, swap the order.

## If numbers overlap the text

Numbers are placed in a small space near the edge of the page. On pages with very narrow margins:

- Reduce the text size; 9–10 pt is enough for most documents.
- Move the numbers to the edge (top or bottom) with less text.
- Gray shadows along the edges of scans can make numbers hard to read. Crop the scan cleanly with [Scan Document](/scan-to-pdf).

## Frequently asked questions

### Does it overwrite existing numbers?

No. The tool adds new numbers and doesn't remove existing ones. If the document already has numbers, choose a different position or use the unnumbered original.

### Can I change the numbers later?

Numbers become part of the page content. The cleanest way to change them is to number the original again with new settings, so keep the unnumbered original.`,
  },

  "how-to-add-watermark-to-pdf": {
    title: "How to add a watermark to a PDF and protect copies of your ID",
    description: "What watermarks are for, why you should write the purpose on ID copies, and settings for a readable watermark.",
    body: `A watermark is semi-transparent text stamped across a document: a proposal marked “DRAFT”, a report marked “CONFIDENTIAL”, or an ID copy that says “For X bank application only”. A watermark shows a document's status at a glance and makes misuse harder.

## When a watermark helps

- **Drafts:** keeps an unapproved contract or proposal from being mistaken for the final version.
- **Confidential documents:** reminds the recipient not to pass it on.
- **Design and proposal files:** adding your company name makes unauthorized reuse harder.
- **Copies of IDs and deeds:** states who the copy was given to and why.

## Why watermark copies of your ID?

A copy of your ID card, driver's license or passport could be used for other purposes in the wrong hands. Writing something like “For ABC lease only, 12 Jan 2027” across the copy makes it much harder to reuse elsewhere. It's also a good way to share personal data only for the purpose it's needed.

Tip: place the watermark over important areas such as the ID number and photo, using a diagonal or tiled layout, so it can't simply be cropped out.

## Step by step

1. Open [Add Watermark](/watermark-pdf) and choose your PDF.
2. Type the watermark text.
3. Pick a layout:
   - **Diagonal:** the classic look, across the middle of the page.
   - **Horizontal:** simpler and easy to read.
   - **Tiled:** the text repeats across the page; the hardest to crop out.
4. Adjust size, color and opacity while watching the preview.
5. Press “Add watermark” and download the file.

It runs in your browser. Sensitive documents like ID copies are never sent to a server.

## Settings for a readable watermark

- **Opacity:** 20–30% balances a visible watermark with readable text underneath. For ID copies you can go up to 35–45%.
- **Color:** gray or light red are the most common choices. Black blends into the text underneath.
- **Size:** large for short words (“DRAFT”), medium for longer sentences.
- **Length:** in the diagonal layout, text over 25–30 characters can run off the page. Use tiled for longer descriptions.

## Can a watermark be removed?

The watermark becomes part of the page content and can't be removed in ordinary PDF readers, though someone with advanced editing software might try. For truly confidential documents, don't rely on a watermark alone; also lock the file with a password using [Protect PDF](/protect-pdf).

## Tools that pair well with watermarks

- Remove unneeded pages with [Split PDF](/split-pdf) before sending.
- Turn a phone photo of your ID into a flat, clean PDF with [Scan Document](/scan-to-pdf) first.
- Sign documents that need a signature with [Sign PDF](/sign-pdf), then add the watermark.

## Frequently asked questions

### Does the document's text stay selectable?

Yes. The watermark is added on top; the document's own text doesn't change.

### Can each page get a different watermark?

The watermark is added the same way to every page. If you need different text on different pages, split the document, watermark each part and merge them again.`,
  },

  "how-to-rotate-and-reorder-pdf-pages": {
    title: "How to rotate, reorder and delete PDF pages",
    description: "The fastest way to fix upside-down scans, change page order and remove pages you don't need.",
    body: `In a batch scan it's very common for some pages to be upside down, some sideways and some out of order. There may be blank pages or an unneeded cover sheet too. This guide explains how to fix a PDF's pages on a single screen.

## Which tool should I use?

- If you only need to fix orientation, [Rotate PDF](/rotate-pdf) is fastest: each tap turns a page 90 degrees.
- If you need to reorder, delete, or do these together with rotating, [Organize Pages](/organize-pdf) does it all on one screen.

## Step by step

1. Open [Organize Pages](/organize-pdf) and choose your PDF. Every page appears as a thumbnail.
2. **Reorder:** hold a page, drag it and drop it in its new place.
3. **Select:** tap one or more pages.
4. **Rotate:** turn the selected pages 90 degrees left or right.
5. **Delete:** remove the selected pages. At least one page has to remain.
6. Press “Save changes” and download the new PDF.

It runs in your browser and your original file doesn't change.

## Does rotating affect quality?

No. Rotating a PDF page doesn't re-process its content; it only changes a setting that says which way the page is shown. Text stays selectable, images don't blur and the file size stays the same.

## Common situations

### Pages got mixed up in a double-sided scan

Some scanners scan all the fronts first, then all the backs, giving an order like 1, 3, 5, 2, 4, 6. For short documents, dragging pages is easiest. For long ones, it can be faster to scan fronts and backs separately, combine them with [Merge PDF](/merge-pdf) and fix the final order here.

### The backs came out upside down

If you flip the paper the wrong way in the scanner, the backs appear upside down. Select them together and turn them right twice (180 degrees).

### A table page is sideways

Landscape tables and charts can appear sideways in a portrait document. Turning the page makes it easier to read on screen and to print.

### There are blank pages

Scanning single-sided documents in double-sided mode inserts blank pages. They're easy to spot in the thumbnails; select and delete them.

## Adding pages from another document

Organize Pages works with the pages already in the file. To add pages from another PDF:

1. If needed, extract the pages you want with [Split PDF](/split-pdf).
2. Combine the two files with [Merge PDF](/merge-pdf).
3. Open the merged file in Organize Pages and move the pages where you want them.

## Frequently asked questions

### Can I bring back deleted pages?

A deleted page isn't in the new file you save, but your original file is unchanged, so you can always start over.

### Does it slow down with long documents?

Thumbnails are prepared page by page. For documents with hundreds of pages the first load can take a few seconds; editing is smooth after that.`,
  },

  "how-to-convert-pdf-to-jpg": {
    title: "How to convert a PDF to JPG: turning pages into images",
    description: "How to save PDF pages as JPG or PNG, pick the right resolution, and tips for social media.",
    body: `To share a poster on Instagram, put a chart from a report into a presentation, or upload a document to a system that only accepts images, you need to turn a PDF page into an image. This guide explains how to choose the right format and resolution.

## Step by step

1. Open [PDF to Image](/pdf-to-jpg) and choose your PDF.
2. Pick the format: **JPG** or **PNG**.
3. Pick the resolution: **Low**, **Normal** or **High**.
4. Choose all pages or specific ones, such as “1-3, 5”.
5. Convert and download the images one by one or as a ZIP.

Pages are turned into images in your browser; your file isn't uploaded.

## JPG or PNG?

**JPG** is ideal for photos and pages with color gradients. Files are small and open everywhere, but sharp edges, especially around small text, can get slightly soft.

**PNG** is lossless and keeps text, lines, tables and logos crisp. The downside is very large files for pages with photos.

In short: JPG for posters, brochures and photo pages; PNG for text, tables and diagrams.

## Which resolution?

- **Low:** quick previews or small images to send in a message.
- **Normal:** on-screen viewing, social media and presentations. Enough in most cases.
- **High:** printing, technical drawings you'll zoom into, and documents with small text.

High resolution makes files noticeably larger. If you're uploading the image to a form, start with Normal to stay under the size limit.

## Tips for social media

- A width of 1080 pixels is commonly recommended for Instagram posts. An A4 page at Normal resolution easily covers that.
- To post a multi-page brochure as a carousel, convert pages separately; numbered file names keep them in order.
- Portrait A4 pages may be cropped in the feed. Check the preview before posting.

## After converting

- If the images are still large, shrink them with [Compress Photos](/compress-image).
- If you need exact pixel dimensions, use [Resize Photos](/resize-image).
- To go the other way and turn images back into a PDF, use [Photo to PDF](/jpg-to-pdf).

## Frequently asked questions

### Can I select text in the image?

No. The image is a picture of the page. To copy text, use the PDF itself or convert it with [PDF to Word](/pdf-to-word).

### Can I convert password-protected PDFs?

Yes, if you know the password. The tool asks for it once and opens the file in your browser.`,
  },

  "how-to-convert-pdf-to-excel": {
    title: "How to convert a PDF to Excel: bank statements and tables",
    description: "How to move PDF tables into Excel, fix number format problems, and clean up the data afterwards.",
    body: `Typing a table from a PDF into Excel by hand can take hours, whether you're sorting bank statement spending into categories, comparing a supplier's price list or charting figures from a report. Converting the PDF to Excel cuts that to minutes.

## Step by step

1. Open [PDF to Excel](/pdf-to-excel) and choose your PDF.
2. Pick the document's language. This helps letters and numbers get recognized correctly, especially in scans.
3. Press “Convert”. The file is processed on a secure server and deleted afterwards.
4. Download the XLSX file and open it in Excel, Numbers or Google Sheets.

## Which PDFs convert well?

- **Best:** tables saved straight to PDF from a program, with clear borders. Bank statements, e-invoices and system reports usually fall here.
- **Good:** borderless tables with tidy columns.
- **Needs care:** scanned documents, merged cells, tables split across pages and multi-column text.

## The number format problem

Countries write numbers differently. In much of Europe and in Turkey, the decimal separator is a comma and the thousands separator a dot: 1.234,56. In the US and UK it's the other way round: 1,234.56. When the PDF and your Excel settings don't match, numbers can end up as text or be read wrongly.

To check: are numbers right-aligned in their cells? Then Excel has recognized them as numbers. Left-aligned means they stayed as text.

How to fix it:

- Select the column, open **Data > Text to Columns**, and set the decimal and thousands separators under “Advanced”.
- Or use **Find and Replace**: remove the thousands separators first, then swap the decimal separator to the one your Excel expects.
- If your Excel's region matches the document's format, numbers are usually recognized directly.

## Cleaning up after converting

- **Header rows:** in multi-page tables, each page's header may repeat. Add a filter and delete those rows.
- **Blank rows:** select them all with **Go To > Special > Blanks** and delete them in one go.
- **Dates:** check that dates are recognized as dates; if not, set the cell format to Date.
- **Totals:** compare the total of the converted data with the total in the PDF. It's the fastest way to spot missing rows.

## Scanned documents

A scanned statement or invoice can be converted too; the tool runs text recognition. The result depends on scan quality. Sharp, straight pages at around 300 DPI work best. If you're photographing with your phone, [Scan Document](/scan-to-pdf) corrects the perspective.

## Privacy

Bank statements contain sensitive information. The file is sent over an encrypted connection and deleted from the server after processing. To send only the pages you need, extract them first with [Split PDF](/split-pdf). If the statement is password-protected, the tool asks for the password.

## Frequently asked questions

### Are formulas created?

No. A PDF only contains results, so values are moved into Excel. You can add formulas like totals and averages afterwards.

### Is it free?

Yes. You can use the cloud tools a number of times for free every day.`,
  },

  "how-to-convert-excel-to-pdf": {
    title: "How to convert Excel to PDF so your tables fit the page",
    description: "Print area, orientation and header row settings that turn spreadsheets into tidy, readable PDFs.",
    body: `A table that looks perfect in Excel can turn into a PDF with columns spilling onto a second page, tiny text, or dozens of blank pages. The problem isn't the converter; it's Excel's page layout settings. This guide covers a few settings to check before converting.

## Step by step

1. Check the page layout settings below and save the file.
2. Open [Excel to PDF](/excel-to-pdf) and choose your XLS, XLSX or ODS file.
3. Press “Convert”.
4. Download the PDF and check that pages break where you expect.

Conversion runs on a secure server with an Office-compatible engine, and your file is deleted afterwards. The page layout settings you made in Excel are respected.

## Five settings to check first

### 1. Print area

To convert only part of a sheet, select those cells and use **Page Layout > Print Area > Set Print Area**. Notes and helper calculations off to the side stay out of the PDF.

### 2. Orientation

For tables with many columns, choose **Page Layout > Orientation > Landscape**. It largely stops columns from spilling onto a second page.

### 3. Fit to page

Under **Page Layout > Scale to Fit**, set width to “1 page” and height to “Automatic”. All columns fit one page wide and rows flow onto as many pages as needed. If forcing one page wide makes the text too small, combine it with landscape.

### 4. Repeat the header row

In multi-page tables, column headers on every page make reading much easier. Under **Page Layout > Print Titles > Rows to repeat at top**, select the header row.

### 5. Prevent blank pages

A single forgotten cell far from the table can make Excel produce dozens of blank pages. Press **Ctrl + End** to jump to the last used cell; if it's far outside the table, delete those rows and columns.

## Several sheets (tabs)

Each sheet in the workbook appears as its own pages in the PDF. Hidden sheets are usually left out. To send only certain sheets, save a copy without the others, or extract the pages you want afterwards with [Split PDF](/split-pdf).

## Charts and formatting

- Charts appear as sharp graphics in the PDF.
- Conditional formatting colors are kept.
- Cell borders are kept, but Excel's gray gridlines aren't printed by default. Add borders to cells if you want the table to look ruled.

## After converting

- [Sign](/sign-pdf) a quote, or add your company name as a [watermark](/watermark-pdf).
- Combine several tables into one file with [Merge PDF](/merge-pdf).
- To go the other way and move a PDF table into Excel, use [PDF to Excel](/pdf-to-excel).

## Frequently asked questions

### Do formulas work in the PDF?

No. The PDF shows the formulas' current results. For quotes and invoices that's an advantage: the recipient can't change the figures.

### Can files with macros be converted?

The visible content of the file is converted; macros aren't run.`,
  },

  "how-to-repair-corrupted-pdf": {
    title: "How to repair a corrupted PDF and recover files that won't open",
    description: "Why PDFs get corrupted, simple steps to try before repairing, and what the repair tool can recover.",
    body: `“The file can't be opened”, “The file is damaged and could not be repaired”, or just a blank screen. Not being able to open an important PDF is frustrating, especially if there's no other copy. This guide explains why PDFs get corrupted and how to recover them.

## Why do PDFs get corrupted?

- **Interrupted downloads:** when the connection drops, only part of the file arrives. The most common cause.
- **Damaged email attachments:** some email systems corrupt or truncate large attachments.
- **Programs that didn't close properly:** if a program crashes or the computer shuts down while saving, the end of the file is missing.
- **Copy errors:** removing a USB drive without ejecting it can leave a partial copy.
- **Badly generated files:** some programs produce PDFs that don't fully follow the standard. They may open in one reader but not another.

## Try these before repairing

1. **Check the file size.** If it's 0 KB or much smaller than expected, the download didn't finish. Download it again instead of repairing.
2. **Download or request it again.** If it came by email, download the attachment again; otherwise ask the sender to resend it.
3. **Open it in another reader.** Try your browser (Chrome, Safari, Edge), Preview or Acrobat Reader. Some readers quietly tolerate small errors.
4. **Check the extension.** Sometimes a “.pdf” file is really a Word document or a ZIP archive.

## Step by step

1. Open [Repair PDF](/repair-pdf) and choose the file that won't open.
2. Press “Repair”. The file is processed on a secure server.
3. Download the repaired file and open it in your PDF reader.

The repair tool rebuilds the file's internal structure (the tables that say where pages and objects are) and writes every readable page into a new PDF. Your file is deleted from the server after processing.

## What can repair recover?

- **Usually recovered:** files with broken structure tables, files saved without their ending, and files that don't fully follow the standard.
- **Partly recovered:** pages in the part of an interrupted download that did arrive.
- **Not recoverable:** files whose data was deleted or overwritten, or encrypted files whose password is unknown.

If some pages are blank or missing after repair, their data most likely isn't in the file any more.

## After repairing

- Save the file under a new name right away and back it up.
- If it's large, shrink it with [Compress PDF](/compress-pdf).
- If it's a scan and you can't search it, add a text layer with [OCR](/ocr-pdf).

## Preventing corruption

- Keep important documents in at least two places (computer and cloud).
- Share large files with a cloud storage link instead of email.
- Always eject USB drives safely.

## Frequently asked questions

### Can I repair an encrypted file?

The repair tool can't read the content of encrypted files. If you know the password, remove it first with [Unlock PDF](/unlock-pdf).

### Is it free?

Yes. You can use the cloud tools a number of times for free every day.`,
  },

  "how-to-remove-password-from-pdf": {
    title: "How to remove a password from a PDF you can open",
    description: "Removing the password from a PDF whose password you know, the difference between open and permission passwords, and storing the unlocked copy safely.",
    body: `Banks, phone carriers and payroll systems often send statements, bills and payslips as password-protected PDFs. That's a good safeguard against the document falling into the wrong hands, but typing the password every time, merging the file with others or archiving it gets tedious. If you know the password, removing it takes seconds.

## Important: this tool doesn't crack passwords

[Unlock PDF](/unlock-pdf) is only for files whose password you know. You enter the password once, the tool checks it and creates an unlocked copy. It won't open a file whose password you don't know. Trying to remove protection from documents that belong to someone else can raise ethical and legal problems.

## Step by step

1. Open [Unlock PDF](/unlock-pdf) and choose the protected PDF.
2. Enter the password. The tool checks that it's correct.
3. Press “Remove password” and download the unlocked file.

It runs in your browser. Neither your file nor your password is sent to any server.

## Open password vs. permission password

PDFs can have two kinds of protection:

- **Open password (user password):** needed to open the file. Bank statements usually use this.
- **Permission password (owner password):** the file opens, but printing, copying or editing is restricted.

If a file won't print or won't let you copy text, it may have a permission password. Only remove such restrictions if you own the file or have the owner's permission.

## Where do I find the password?

Organizations usually explain the password in the email or text message that comes with the document, or in your customer agreement. Often it follows a rule such as certain digits of a personal detail. If you can't find it, ask their customer service. Getting the right information is faster and safer than guessing.

## Storing the unlocked copy safely

Once the password is removed, anyone can open the document. So:

- Keep the unlocked copy only on your own devices and in an encrypted cloud folder.
- If you need to share it, set a new password with [Protect PDF](/protect-pdf) before sending.
- On a shared computer, delete the file and its copy in [My Files](/files) when you're done.

## What you can do after unlocking

- Combine monthly statements into one yearly file with [Merge PDF](/merge-pdf).
- Turn them into a spreadsheet to analyze spending with [PDF to Excel](/pdf-to-excel).
- Summarize the document or ask questions about it with the [PDF Assistant](/ai-pdf-assistant).

## Frequently asked questions

### What if I enter the wrong password?

The tool tells you the password is wrong and doesn't change anything. You can try again.

### Does my original file change?

No. A new unlocked copy is created; the protected original stays as it was.`,
  },

  "dwg-vs-dxf-difference": {
    title: "DWG vs. DXF: what's the difference, and which should you use?",
    description: "AutoCAD's two main file formats, how they differ, and which is right for laser cutting, CNC and sharing drawings.",
    body: `Anyone who works with technical drawings eventually asks: “Should I send this as DWG or DXF?” Both were developed by Autodesk and can store the same drawing, but they were designed for different purposes.

## What is DWG?

DWG (drawing) is AutoCAD's native file format. It stores everything in a drawing (lines, layers, blocks, dimensions, layouts, object properties) as completely as possible. It's a binary format, so it can't be read in a text editor.

- **Advantages:** small files that open quickly and keep every AutoCAD feature.
- **Disadvantages:** it's a closed format. Other programs can read DWG, but some features may be lost. DWG files saved in newer versions may not open in older AutoCAD releases.

## What is DXF?

DXF (Drawing Exchange Format) is an exchange format Autodesk published in 1982 for moving drawings between programs. Its structure is documented and open, and it's usually stored as text (ASCII).

- **Advantages:** almost every CAD, CAM, laser-cutting, CNC and vector design program reads DXF. Because the format is documented, transfers between programs are more predictable.
- **Disadvantages:** the same drawing is usually several times larger as DXF than as DWG. Some advanced AutoCAD objects are simplified on export.

## Quick comparison

- **Developer:** Autodesk for both.
- **Purpose:** DWG is a working format; DXF is an exchange format.
- **Structure:** DWG is binary; DXF is mostly text.
- **File size:** DWG small; DXF large.
- **Compatibility:** DWG works best in AutoCAD; DXF works almost everywhere.

## When to use which

### Use DWG

- When the other person also uses AutoCAD or a program with good DWG support.
- When work on the drawing will continue and layers, blocks and layouts must be kept intact.
- When archiving a project.

### Use DXF

- When sending a file to a laser cutter, plasma cutter, waterjet or CNC machine. Most of their software expects DXF.
- When you don't know which program the other person uses.
- When moving a drawing into Illustrator, Inkscape or another vector program.

### Use PDF

If the other person only needs to view, measure or print the drawing, not edit it, PDF is the right format. Anyone can open it, the drawing can't be changed, and a vector PDF keeps the scale.

## Converting DWG and DXF to PDF

In PDFixx both formats can be turned into vector PDFs without AutoCAD:

- [DWG to PDF](/dwg-to-pdf): DWG files from AutoCAD 2.5 to 2025.
- [DXF to PDF](/dxf-to-pdf): DXF files from any CAD program.
- [CAD to Image](/dwg-to-image): to share a drawing as PNG, JPG or SVG.

For details on model space, layouts, paper size, color modes and layers, see our [DWG to PDF guide](/guides/how-to-convert-dwg-to-pdf).

## Frequently asked questions

### How do I convert DWG to DXF?

In AutoCAD, use **Save As** and choose DXF as the file type. Free programs such as DraftSight and LibreCAD can do this conversion too.

### Does the DXF version matter?

Yes. Older machines and programs may not read newer DXF versions. When sending to a cutting machine, an older, widely supported version such as R12 or 2000 is usually the safest choice.`,
  },

  "how-to-annotate-pdf": {
    title: "How to annotate a PDF: drawing, highlighting and adding text",
    description: "How to mark up PDFs without printing them, highlight text and add notes, with tips for studying, reviewing and filling in forms.",
    body: `Writing corrections on a draft, highlighting key passages in study notes, marking up a plan, or filling in a form that was meant to be printed: none of these require printing the PDF. This guide explains how to draw, highlight and add text on top of a PDF.

## Three basic tools

[Edit & Annotate](/edit-pdf) has three markup tools:

- **Pen:** for freehand drawing: circles, arrows, underlines and handwritten notes.
- **Marker:** a thick, semi-transparent line that highlights text without hiding it.
- **Text:** adds typed text anywhere on the page. Ideal for filling in forms and tidy notes.

Each tool has several colors. You can undo a mistake and redo what you undid.

## Step by step

1. Open [Edit & Annotate](/edit-pdf) and choose your PDF.
2. Pick a tool and a color from the toolbar.
3. Draw or highlight on the page. For text, tap where you want to type and enter it.
4. Save when you're done and download the new PDF.

Everything happens in your browser; your file isn't uploaded. Your marks are added on top of the page and look the same in every PDF reader. The document's own text doesn't change and stays selectable.

## Ways to use it

### Reviewing a draft

A color code makes feedback on a colleague's or student's draft much clearer:

- Red pen: errors that must be fixed
- Yellow marker: points to discuss
- Blue text: suggestions and explanations

### Studying

- Highlight definitions in one color and examples in another.
- Write short summaries in the margins.
- Before an exam, review by reading only what you highlighted.

### Filling in forms

On forms without fillable fields, meant to be filled in by hand, use the Text tool to type into each field. Then add your signature with [Sign PDF](/sign-pdf). You can fill in and return the form without a printer or scanner.

### Marking up plans and drawings

Circle the areas you want changed on the PDF of an architectural plan or technical drawing and add notes. If you have CAD files, convert them first with [DWG to PDF](/dwg-to-pdf).

## Tips for good markup

- **Less is more:** highlighting everything is the same as highlighting nothing.
- **Zoom in:** working zoomed in on small text gives neater lines.
- **Finger on a phone, mouse or stylus on a computer:** handwritten notes look much more natural on touch screens.

## Changing existing text

This tool adds new content to the PDF; it doesn't change existing text. To rewrite a paragraph, convert the document with [PDF to Word](/pdf-to-word), make your changes, and turn it back into a PDF with [Word to PDF](/word-to-pdf).

## Frequently asked questions

### Can I remove my marks later?

You can undo them before saving. Once saved, marks become part of the page; to change them, mark up the original again. So keep the unmarked original.

### Does the file get bigger?

Marks are added as a light layer on the page. The file may grow a little; if needed, shrink it with [Compress PDF](/compress-pdf).`,
  },

  "how-to-convert-photos-to-pdf": {
    title: "How to convert photos to PDF and combine several images in one file",
    description: "How to combine JPG, PNG and iPhone photos into one PDF, with tips on page size, margins and file size.",
    body: `When you hand in homework pages as one file, send receipt photos to your accountant or put together a product catalog, a single PDF is much tidier than dozens of separate photos. This guide explains how to turn photos into a PDF that looks good.

## Step by step

1. Open [Photo to PDF](/jpg-to-pdf) and choose images or drag them onto the page.
2. Drag to set their order. Each image becomes a page.
3. If needed, crop, straighten or apply a filter to an image.
4. Pick the page size (A4, Letter or fit to image) and the margin.
5. Create the PDF and download it.

Conversion happens entirely in your browser; your photos aren't uploaded.

## Which page size?

- **A4:** the standard paper size in Europe and most of the world. The right choice for document photos, homework and files you'll print.
- **Letter:** the size used in the US and Canada. For documents going there.
- **Fit image:** each page takes the size of its photo. Best for photo albums, portfolios and files viewed on screen.

With A4 and Letter, **orientation** is chosen automatically: portrait photos go on portrait pages and landscape photos on landscape pages.

## Margins

- **None:** the image fills the page. For photo albums.
- **Small:** recommended for documents. Keeps edges from being cut off when printing.
- **Large:** for room to write notes, or a more elegant look.

## Better results for document photos

A photo of a document shows the table at the edges, shadows and a tilted page. In that case [Scan Document](/scan-to-pdf) is a better fit: it finds the edges, corrects the perspective and sharpens the text. The crop and filter options in Photo to PDF let you make the same fixes to individual images.

## Keeping file size under control

Each phone photo can be 3–8 MB, so a PDF of 20 photos can easily pass 100 MB. To email it or upload it to a form:

1. Shrink the photos first with [Compress Photos](/compress-image) at Balanced.
2. If needed, bring the long edge down to 2000 pixels with [Resize Photos](/resize-image). Even that is plenty sharp for an A4 page.
3. Then convert them to PDF.

You can also shrink the finished PDF with [Compress PDF](/compress-pdf).

## iPhone photos (HEIC)

iPhones save photos as HEIC by default. HEIC images open directly in Safari. If you have trouble in another browser, set **Settings > Camera > Formats > Most Compatible** on your iPhone so photos are saved as JPG.

## Frequently asked questions

### How many photos can I add?

There's no fixed limit. When working with many large photos, shrinking them first speeds things up.

### Can I get the photos back out of the PDF later?

Use [PDF to Image](/pdf-to-jpg) to turn the pages back into images.`,
  },

  "how-to-convert-powerpoint-to-pdf": {
    title: "How to convert PowerPoint to PDF and share presentations anyone can open",
    description: "How to turn presentations into PDFs, what happens to animations and videos, handing out slides, and converting back.",
    body: `When you send a presentation to attendees, show it on another computer without font problems, or add a portfolio to an application, PDF is the safest format. Someone without PowerPoint can open a PDF on their phone, tablet or computer. This guide explains how to convert your presentation and what to watch out for.

## Step by step

1. Open [PowerPoint to PDF](/powerpoint-to-pdf).
2. Choose your PPT, PPTX or ODP file.
3. Press “Convert”.
4. Download the PDF. Each slide becomes a page.

Conversion runs on a secure server with an Office-compatible engine, and your file is deleted afterwards. Design, fonts, images and slide layout are kept.

## What carries over and what doesn't

**Carries over:**

- Slide design, backgrounds and themes
- Text, tables, charts and SmartArt
- Images and shapes
- Hyperlinks

**Doesn't carry over:**

- **Animations and transitions:** each slide's final state becomes the page. Bullets that appear one by one all show at once in the PDF.
- **Video and audio:** they can't play in a PDF; the frame shown on the slide stays.
- **Speaker notes:** the PDF contains only the slides.

## A tip for animated presentations

If bullets appear one at a time and you want to keep that flow in the PDF, duplicate the key slides and reveal one more bullet on each copy. Paging through the PDF then gives the same effect.

## File size

Presentations with high-resolution photos can produce large PDFs. Before emailing, shrinking the file with [Compress PDF](/compress-pdf) at Recommended often cuts the size by more than half without changing how slides look.

## Handing out slides

- After converting, add [Page Numbers](/add-page-numbers) so attendees can ask about “slide 12”.
- Add a [watermark](/watermark-pdf) to slides with copyrighted content.
- If you want attendees to take notes on the slides, just share the PDF; they can add their own notes with [Edit & Annotate](/edit-pdf).

## Going the other way: PDF to PowerPoint

If you need to update a presentation you only have as a PDF, [PDF to PowerPoint](/pdf-to-powerpoint) turns each page into an editable slide. Text arrives in editable boxes and images as separate objects. Swap the fonts for the ones in your own template afterwards for a consistent look.

## Frequently asked questions

### Will the fonts break?

Common fonts are kept as they are. If you used a custom font you installed yourself, turning on **File > Options > Save > Embed fonts in the file** in PowerPoint before saving gives the best result.

### What about hidden slides?

Hidden slides are usually left out of the PDF. Unhide them before converting if you want them all included.`,
  },
};
