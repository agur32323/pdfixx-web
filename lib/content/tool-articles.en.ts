import type { ToolArticles } from "./types";

export const toolArticlesEn: ToolArticles = {
  ai: {
    intro: [
      "The PDF Assistant tells you what a long document says without making you read all of it. Upload a contract, report, paper or official letter and it reads the document, writes a summary, lists the key dates and amounts, translates it and answers your questions about it.",
      "The assistant uses Anthropic's Claude. Besides the text, it can read tables, stamps and images from the page itself. Answers link to the page where the information appears, so you can check the source with one tap.",
    ],
    steps: [
      "Open the PDF Assistant and choose a PDF, or drop it on the page.",
      "Read the consent screen, which explains that the document is sent to Claude, and continue.",
      "Tap Summarize, Key points, Translate or Explain simply, or type your own question.",
      "Use the page links in the answer to check the source. Copy the answer or save it as a PDF.",
    ],
    uses: [
      "Finding what a lease, job offer or subscription contract requires from you, and its penalties",
      "Getting the main points of a long report or academic paper in minutes",
      "Reading a document written in another language",
      "Understanding in plain words what an official letter, notice or bill is asking for",
    ],
    tips: [
      "Specific questions get better answers: “What are the termination terms?” works better than “Tell me about this”.",
      "If a scanned document has no text layer, running OCR first lets the assistant handle longer documents.",
      "AI can make mistakes. Check important details against the document before acting on them.",
    ],
    faq: [
      ["Is my document stored?", "No. Its content is sent over an encrypted connection to Claude to produce the answer; the PDFixx server doesn't keep it."],
      ["How long can documents be?", "Documents with text work up to hundreds of pages. For very long files the first pages are used, and the assistant tells you so. Scanned documents made only of images must be under 7 MB."],
      ["Is it free?", "Yes. You get a number of free questions on the site every day, and they reset the next day."],
      ["Which languages does it support?", "It reads, answers and translates in many languages, including English and Turkish."],
    ],
  },

  merge: {
    intro: [
      "Merge PDF combines several PDF files into one document. Use it to gather a month of invoices in one file, send the parts of an application as a single PDF, or put scanned pages back together.",
      "Merging happens entirely in your browser; your files are never uploaded. Even files with hundreds of pages and hundreds of megabytes merge in seconds. Pages aren't re-processed, so text stays selectable and links and page sizes stay as they were.",
    ],
    steps: [
      "Choose your PDF files or drag them onto the page. You can add more later with “Add PDFs”.",
      "Hold and drag the files to put them in order. They're merged from top to bottom.",
      "Check the total page count and size.",
      "Press “Merge PDFs” and download the result.",
    ],
    uses: [
      "Sending a CV, diploma and reference letter as one file for a job application",
      "Forwarding a month of invoices to your accountant as a single PDF",
      "Turning pages that were scanned one by one into a single document",
      "Collecting the sections of a report from different people",
    ],
    tips: [
      "If you add a password-protected PDF, we ask for its password once. The file is still opened only in your browser.",
      "After merging, use “Continue with this file” to compress, number or sign the result.",
      "If you only need some pages, take them out with Split PDF first, then merge.",
    ],
    faq: [
      ["How many files can I merge?", "There's no fixed limit. Your device's memory sets it; modern computers and phones merge hundreds of pages without trouble."],
      ["Are my files uploaded?", "No. Merging runs inside your browser and finishes even if you go offline."],
      ["Does merging reduce quality?", "No. Pages are copied as they are, so text, images and resolution don't change."],
    ],
  },

  split: {
    intro: [
      "Split PDF divides a PDF into several files or pulls out the pages you need. It's the tool for sending only one part of a long report, or for when each page has to be its own file.",
      "There are four ways to split: by range (for example 1-3, 5, 8-10), every N pages, every page as a separate file, or picked pages gathered into one PDF. It runs in your browser and keeps the original quality.",
    ],
    steps: [
      "Choose the PDF you want to split.",
      "Pick a mode: By range, Every N pages, Every page or Pick pages.",
      "Type the ranges or tick the pages. The number of files it will create appears right below.",
      "Press “Split PDF”. If several files are created, download them all as one ZIP.",
    ],
    uses: [
      "Separating just the signature page of a contract",
      "Breaking a batch scan into one file per document",
      "Cutting a large PDF into parts that fit under an email attachment limit",
      "Extracting chapters from a book or course notes",
    ],
    tips: [
      "In range mode, turn on “Merge ranges into one file” to get, for example, pages 1-2 and 7-9 as a single PDF.",
      "To choose pages by sight, use “Pick pages” and tap the thumbnails.",
    ],
    faq: [
      ["Does the quality change?", "No. Pages are copied into the new files exactly as they are."],
      ["Can I split an encrypted PDF?", "Yes. You enter the password once and the work still happens in your browser."],
      ["How do I download many files?", "Download them one by one, or use “Download all (ZIP)” to get a single archive."],
    ],
  },

  organize: {
    intro: [
      "Organize Pages shows a PDF's pages as thumbnails. Drag pages to reorder them, delete the ones you don't need and rotate the ones facing the wrong way.",
      "Scans often come out in the wrong order or upside down. This tool lets you fix all of it on one screen and save a new PDF. Everything happens in your browser.",
    ],
    steps: [
      "Open the PDF you want to organize. Every page appears as a thumbnail.",
      "Hold a page and drag it to its new position.",
      "Tap pages to select them, then rotate them left or right or delete them.",
      "Press “Save changes” to create and download the new PDF.",
    ],
    uses: [
      "Putting pages scanned out of order back in sequence",
      "Removing blank pages and unneeded cover pages",
      "Fixing sideways table pages",
    ],
    tips: [
      "Select several pages to rotate or delete them in one go.",
      "At least one page has to remain; the tool warns you if you try to delete them all.",
    ],
    faq: [
      ["Does my original file change?", "No. Your changes are saved as a new PDF and the original stays as it was."],
      ["How do I add pages?", "Use Merge PDF to bring in pages from another file, then arrange them here."],
    ],
  },

  rotate: {
    intro: [
      "Rotate PDF fixes pages that are sideways or upside down, a common problem with phone scans and landscape tables.",
      "Each tap turns a page 90 degrees, and you can turn all pages left or right at once. Rotation only changes how a page is displayed, not its content, so there's no loss in quality.",
    ],
    steps: [
      "Choose your PDF. The pages appear as thumbnails.",
      "Tap a page to turn it; each tap rotates it 90 degrees.",
      "Use Left or Right under “All” to turn every page.",
      "Press “Rotate and save” to download the new file.",
    ],
    uses: [
      "Fixing pages that were scanned upside down",
      "Making landscape tables and charts readable",
      "Straightening documents photographed with a phone",
    ],
    tips: [
      "If you also need to reorder or delete pages, Organize Pages does all three at once.",
    ],
    faq: [
      ["Is the rotation permanent?", "Yes. The saved file opens with the new orientation in every PDF reader."],
      ["Is there any quality loss?", "No. The page content isn't changed, only its orientation."],
    ],
  },

  compress: {
    intro: [
      "Compress PDF makes files small enough to email and to upload to forms. PDFs are usually large because of high-resolution images and embedded fonts, and the tool optimizes them as far as you need.",
      "There are three levels. Light shrinks the file losslessly without touching images. Recommended makes it much smaller with no visible loss. Maximum aims for the smallest file. You can run it on your device, or on a secure cloud server to keep the text selectable.",
    ],
    steps: [
      "Choose the PDF you want to compress.",
      "Pick a level: Light, Recommended or Maximum.",
      "Choose where to process it: on your device or in the cloud.",
      "Press “Compress”. The result screen shows how much smaller the file got.",
    ],
    uses: [
      "Getting a file under an email attachment limit",
      "Meeting the size limit of an online application form",
      "Reducing the space taken up by scanned documents",
      "Saving cloud storage",
    ],
    tips: [
      "Strong on-device compression turns pages into images, so the text can no longer be selected or searched. Pick Cloud to keep the text.",
      "A file that is already optimized may not get any smaller; the tool tells you when that happens.",
      "Encrypted files can only be lightly compressed on device. Remove the password first to shrink them further.",
    ],
    faq: [
      ["How much smaller will it get?", "It depends on the content. Files with photos and scans often shrink by 50 to 90 percent. Text-only files are already small and gain less."],
      ["Will quality suffer?", "Light is lossless. At Recommended the difference is usually invisible. At Maximum you may notice softer images."],
      ["Is cloud compression safe?", "The file is sent over an encrypted connection and deleted after processing. If you'd rather not upload it at all, compress on your device."],
    ],
  },

  ocr: {
    intro: [
      "OCR (optical character recognition) turns the writing in scanned or photographed PDFs into real text. Afterwards you can search the document, select and copy text, and use screen readers.",
      "The pages look exactly the same; an invisible text layer is added behind the image. Choosing the document's language matters for accuracy: pick English, Turkish or both. This tool uses a secure server to process the file.",
    ],
    steps: [
      "Choose your scanned PDF.",
      "Pick the document's language: English, Turkish or both.",
      "Press “Recognize text”.",
      "Download the searchable PDF and try it with Ctrl+F.",
    ],
    uses: [
      "Searching scanned archive documents",
      "Copying a quote from an old book or article",
      "Preparing a document for the PDF Assistant or PDF to Word",
    ],
    tips: [
      "Flat, well-lit and sharp scans are recognized far more accurately.",
      "Pick the right language so accented letters are recognized correctly.",
    ],
    faq: [
      ["Does it recognize handwriting?", "OCR is built for printed text. It may partly work on neat handwriting, but the result isn't guaranteed."],
      ["Does my document look different?", "No. The page looks the same; a selectable text layer is added behind it."],
      ["Is there a daily limit?", "You can use the cloud tools a number of times for free every day; the count resets the next day."],
    ],
  },

  repair: {
    intro: [
      "Repair PDF tries to recover PDFs that won't open, show errors or were only partly downloaded. It rebuilds the broken file structure and saves the readable pages into a new PDF.",
      "Files most often break because of interrupted downloads, damaged email attachments or programs that didn't close properly. The tool fixes most of these structural errors. Processing runs on a secure conversion server.",
    ],
    steps: [
      "Choose the PDF that won't open.",
      "Press “Repair”.",
      "Download the repaired file and open it in your PDF reader.",
    ],
    uses: [
      "Recovering PDFs that say “file is damaged” or “cannot be opened”",
      "Fixing email attachments that didn't download completely",
      "Fixing files that open in some programs but not others",
    ],
    tips: [
      "Try downloading the file again first; if an interrupted download was the problem, that's the cleanest fix.",
      "If pages are missing after repair, their data may no longer be in the file at all.",
    ],
    faq: [
      ["Can every broken file be recovered?", "No. Files whose data was deleted or overwritten can't be recovered, but most files with a damaged structure can."],
      ["Is my file stored?", "No. It's sent over an encrypted connection and deleted from the server after processing."],
    ],
  },

  scan: {
    intro: [
      "Scan Document turns your phone's camera into a scanner. When you photograph a document, it finds the edges, corrects the perspective and turns the page into a flat, readable PDF page.",
      "You can adjust the corners yourself and pick a filter: Original, Enhance, Gray or B&W. Scan several pages and combine them into one PDF. All of it happens on your device; your photos aren't uploaded anywhere.",
    ],
    steps: [
      "Open the camera on your phone, or pick a photo of a document on your computer.",
      "The tool finds the document's edges. Drag the corners to fine-tune them if needed.",
      "Pick a filter. For text documents, Enhance or B&W give the most readable result.",
      "Add more pages, set their order and create the PDF.",
    ],
    uses: [
      "Sending back a signed form as a PDF without a scanner",
      "Archiving receipts and invoices digitally",
      "Saving lecture notes and whiteboards",
      "Making a clean PDF of an ID or certificate instead of a photocopy",
    ],
    tips: [
      "Place the document on a dark, flat surface; edge detection becomes much more accurate.",
      "Light it from the side rather than from behind you to avoid your shadow, and keep the flash off.",
      "Run the PDF through OCR if you want to search its text afterwards.",
    ],
    faq: [
      ["Do I need to install an app?", "No. Scanning works in the browser. If you scan often, our iOS app also has live edge detection."],
      ["Are my photos sent anywhere?", "No. Edge detection, correction and PDF creation all happen on your device."],
    ],
  },

  imagepdf: {
    intro: [
      "Photo to PDF combines JPG, PNG, WebP and other images into a single PDF. Each image becomes a page, in the order you choose.",
      "Choose the page size (A4, Letter or fit to image) and the margin. Portrait and landscape images are placed on the page automatically. Conversion happens entirely in your browser.",
    ],
    steps: [
      "Choose images or drag them onto the page.",
      "Drag to reorder them; crop or apply a filter if needed.",
      "Pick the page size and margin.",
      "Create the PDF and download it.",
    ],
    uses: [
      "Sending photos of documents as a single PDF",
      "Handing in homework or project pages as one file",
      "Turning a set of photos into a shareable PDF",
    ],
    tips: [
      "A4 with a small margin works best for documents; “Fit image” works best for photos.",
      "If you're adding many large photos, shrink them first with Compress Photos to keep the PDF small.",
    ],
    faq: [
      ["Which formats are supported?", "Any image your browser can open: JPG, PNG, WebP and GIF. HEIC photos from iPhones open directly in Safari."],
      ["Do the images lose quality?", "Images are placed in the PDF at high quality and print sharply."],
    ],
  },

  word_pdf: {
    intro: [
      "Word to PDF converts DOC, DOCX, ODT and RTF documents to PDF. A PDF looks the same on every device and program, which makes it the safest way to share CVs, letters, proposals and assignments.",
      "Conversion runs on a secure server with a Microsoft Office-compatible engine. Fonts, tables, images, headers, footers and page layout are kept. Your file is deleted from the server after processing.",
    ],
    steps: [
      "Choose your Word document (.doc, .docx, .odt or .rtf).",
      "Press “Convert”.",
      "Download the PDF or continue with another tool.",
    ],
    uses: [
      "Sending a CV that looks the same on every computer",
      "Preparing letters and forms for official applications",
      "Turning essays and theses into the format your school asks for",
    ],
    tips: [
      "If you used an unusual font, turn on “Embed fonts in the file” in Word for the best result.",
      "To add a signature afterwards, continue with Sign PDF.",
    ],
    faq: [
      ["Will the formatting break?", "No, the layout is kept. Very rare fonts may be replaced with a similar one."],
      ["Is there a file size limit?", "The cloud tools handle files up to 250 MB."],
      ["Is it free?", "Yes. You can use the cloud tools a number of times for free every day."],
    ],
  },

  excel_pdf: {
    intro: [
      "Excel to PDF converts XLS, XLSX and ODS spreadsheets to PDF. Tables, cell formatting, charts and page setup are kept, so the recipient sees the sheet correctly even without Excel.",
      "Conversion runs on a secure server with an Office-compatible engine. Print areas and page orientation you set in Excel are respected.",
    ],
    steps: [
      "Choose your spreadsheet (.xls, .xlsx or .ods).",
      "Press “Convert”.",
      "Download the PDF and check that the pages break where you expect.",
    ],
    uses: [
      "Sending quotes and invoices in a form that can't be edited",
      "Sharing reports and budgets with a manager",
      "Getting a sheet ready to print",
    ],
    tips: [
      "For wide tables, set the orientation to landscape and use “Fit to one page” in Excel for a tidier PDF.",
      "To convert only part of a sheet, set a print area in Excel first.",
    ],
    faq: [
      ["Are multiple sheets (tabs) converted?", "Yes, each sheet appears as its own pages in the PDF."],
      ["Do formulas work in the PDF?", "No. The PDF shows the results of your formulas; it doesn't calculate."],
    ],
  },

  ppt_pdf: {
    intro: [
      "PowerPoint to PDF converts PPT, PPTX and ODP presentations to PDF. Each slide becomes a page, and the design, fonts and images are kept.",
      "A PDF is the easiest way to show a presentation on a computer or phone without PowerPoint, and it's often smaller than the original. Conversion runs on a secure server.",
    ],
    steps: [
      "Choose your presentation (.ppt, .pptx or .odp).",
      "Press “Convert”.",
      "Download the PDF.",
    ],
    uses: [
      "Handing out slides to attendees",
      "Presenting on another computer without font problems",
      "Sharing portfolios and pitch decks",
    ],
    tips: [
      "Animations and transitions aren't carried over; each slide's final state becomes the page.",
      "If the file comes out large, shrink it with Compress PDF.",
    ],
    faq: [
      ["Are speaker notes included?", "No, the PDF only contains the slides themselves."],
      ["What happens to videos?", "Embedded videos can't play in a PDF; the frame shown on the slide stays."],
    ],
  },

  pdf_image: {
    intro: [
      "PDF to Image turns PDF pages into JPG or PNG images. Use it to share a page on social media, add it to a presentation or upload it to a form that only accepts images.",
      "Convert every page or only the ones you need, at Low, Normal or High resolution. It runs in your browser.",
    ],
    steps: [
      "Choose your PDF.",
      "Pick the format (JPG or PNG) and the resolution.",
      "Choose all pages or specific ones (e.g. 1-3, 5).",
      "Convert and download the images one by one or as a ZIP.",
    ],
    uses: [
      "Sharing a poster or brochure on Instagram",
      "Adding a chart from a PDF to a presentation",
      "Uploading a document to systems that only accept images",
    ],
    tips: [
      "JPG gives smaller files and suits pages with photos. PNG is better for crisp text and lines.",
      "Use High for print and Normal for sharing on screens.",
    ],
    faq: [
      ["How sharp are the images?", "At High resolution pages are rendered at print quality."],
      ["Are my files uploaded?", "No, pages are turned into images in your browser."],
    ],
  },

  pdf_word: {
    intro: [
      "PDF to Word turns PDF files into editable DOCX documents. Paragraphs, headings, tables and images are rebuilt so you can edit them in Word.",
      "For scanned PDFs, text recognition (OCR) kicks in. Choosing the document's language helps letters get recognized correctly. Conversion runs on a secure server and your file is deleted afterwards.",
    ],
    steps: [
      "Choose your PDF.",
      "Pick the document's language; this matters most for scanned documents.",
      "Press “Convert”.",
      "Download the DOCX file and open it in Word, Pages or Google Docs.",
    ],
    uses: [
      "Updating a document when all you have left is the PDF",
      "Adapting a contract template to your own needs",
      "Reusing tables and text from a PDF in another document",
    ],
    tips: [
      "Multi-column magazine pages and complex designs may need some tidying after conversion.",
      "The tool asks for the password of encrypted PDFs; files whose password you don't know can't be converted.",
    ],
    faq: [
      ["Are special characters kept?", "Yes. In PDFs with text, characters carry over as they are. For scans, picking the right language makes sure accented letters are recognized."],
      ["Are tables kept?", "Yes, they're rebuilt as Word tables."],
      ["Is there a daily limit?", "You can use the cloud tools a number of times for free every day."],
    ],
  },

  pdf_excel: {
    intro: [
      "PDF to Excel moves the tables in a PDF into editable XLSX spreadsheets. No more retyping numbers from bank statements, price lists and reports.",
      "The tool finds the tables on each page and places rows and columns into cells. Scanned documents go through text recognition too. Conversion runs on a secure server.",
    ],
    steps: [
      "Choose a PDF that contains tables.",
      "Pick the document's language.",
      "Press “Convert”.",
      "Download the XLSX file and open it in Excel or Google Sheets.",
    ],
    uses: [
      "Analyzing spending from a bank statement",
      "Comparing supplier price lists",
      "Building charts from the tables in a report",
    ],
    tips: [
      "Tables with clear borders give the cleanest result.",
      "After converting, check that numbers were recognized as numbers (right-aligned, not left-aligned).",
    ],
    faq: [
      ["Is text outside tables included?", "Yes, other text is placed in the sheet too, but the tool works best on tables."],
      ["Does each page become a separate sheet?", "Depending on the document's structure, tables go into one or several sheets."],
    ],
  },

  pdf_ppt: {
    intro: [
      "PDF to PowerPoint turns PDF pages into editable PPTX slides. It's ideal for reworking a presentation you only have as a PDF, or reusing its pages in your own deck.",
      "Each PDF page becomes a slide. Text is placed in editable boxes and images as separate objects. Conversion runs on a secure server.",
    ],
    steps: [
      "Choose your PDF.",
      "Pick the document's language.",
      "Press “Convert” and download the PPTX file.",
    ],
    uses: [
      "Updating a presentation that was sent as a PDF",
      "Adding report pages to a meeting deck",
      "Reusing the design of an old presentation",
    ],
    tips: [
      "Swap the fonts for the ones in your own template afterwards for a consistent look.",
    ],
    faq: [
      ["Are animations included?", "No. A PDF has no animations, so slides are created static."],
      ["Can I edit the slides?", "Yes, text boxes and images can be edited one by one in PowerPoint."],
    ],
  },

  image_compress: {
    intro: [
      "Compress Photos makes JPG, PNG and WebP images smaller without visible quality loss. Phone photos of 4–8 MB often drop to a few hundred kilobytes.",
      "There are three presets: High quality, Balanced and Smallest. You can also set a target size to keep every photo under a given number of KB, which is very handy for application forms with upload limits. Everything runs in your browser.",
    ],
    steps: [
      "Choose photos or drag them onto the page. You can process many at once.",
      "Pick a level, or type a target size in KB.",
      "Press “Compress”.",
      "Download the smaller photos one by one or as a ZIP.",
    ],
    uses: [
      "Sending photos faster by email or messaging apps",
      "Meeting limits like “maximum 200 KB” on application forms",
      "Speeding up images on a website",
      "Keeping your phone and cloud storage from filling up",
    ],
    tips: [
      "Balanced is almost always enough for sharing.",
      "If a photo is still too big, also reduce its pixel size with Resize Photos; together they give the best result.",
    ],
    faq: [
      ["Are my photos uploaded?", "No. Compression happens entirely in your browser."],
      ["How much quality is lost?", "At High quality and Balanced the difference is invisible on most screens. Smallest is meant for email and form uploads."],
      ["How many photos can I compress at once?", "There's no fixed limit; you can process dozens in one go."],
    ],
  },

  image_resize: {
    intro: [
      "Resize Photos changes the width and height of images. Resize by percentage (e.g. 50%), by exact pixels, or by setting the long edge to a given size.",
      "The aspect ratio is kept, so photos never look squashed or stretched. Resize many photos with the same settings at once. It runs in your browser.",
    ],
    steps: [
      "Choose your photos.",
      "Pick how to resize: Percent, Pixels or Long edge.",
      "Enter the value; the new dimensions appear in the preview.",
      "Press “Resize” and download the results.",
    ],
    uses: [
      "Bringing a passport or profile photo to the required pixel size",
      "Making blog and online store images the same width",
      "Shrinking large photos before adding them to a presentation",
    ],
    tips: [
      "For the web, a long edge of 1600–2000 pixels looks sharp on most screens and cuts the file size a lot.",
      "Enlarging a small photo doesn't add detail; upscaled images can look blurry.",
    ],
    faq: [
      ["Is the aspect ratio kept?", "Yes, always."],
      ["Does the file size shrink too?", "Yes. Fewer pixels means a smaller file."],
    ],
  },

  dwg_pdf: {
    intro: [
      "DWG to PDF turns AutoCAD drawings into high-quality vector PDFs. A vector PDF stays sharp at any zoom, and lines, text and dimensions stay selectable.",
      "Convert the saved layout, model space, or all layouts (each on its own page). Set the paper size, choose color, grayscale or black and white, keep layers and fit the drawing to the page. DWG, DXF and DWF files from AutoCAD 2.5 to 2025 are supported. Conversion runs on a secure server.",
    ],
    steps: [
      "Choose your DWG file.",
      "Pick what to convert: Saved layout, Model space or All layouts.",
      "Set the paper size, color mode and layer options.",
      "Press “Convert” and download the PDF.",
    ],
    uses: [
      "Sending plans to clients or sites that don't have AutoCAD",
      "Converting drawings to PDF for permit and planning submissions",
      "Viewing projects on a tablet or phone",
      "Preparing drawing sheets for printing",
    ],
    tips: [
      "If your sheets are set up in layout tabs, “All layouts” gives you every sheet as a separate page.",
      "With “Keep layers” on, you can switch layers on and off in your PDF reader.",
      "If colors print too faint, try black and white.",
    ],
    faq: [
      ["Does my drawing stay vector?", "Yes. The output is a vector PDF; lines don't pixelate and scale is kept."],
      ["Which AutoCAD versions are supported?", "DWG, DXF and DWF files saved by AutoCAD 2.5 through 2025."],
      ["What about external references (xrefs)?", "Xrefs that aren't embedded in the file can't be included. Bind them into the drawing in AutoCAD before converting."],
    ],
  },

  dxf_pdf: {
    intro: [
      "DXF to PDF converts DXF drawings into vector PDFs. DXF is the common format for moving drawings between AutoCAD, LibreCAD, SolidWorks, laser cutters and CNC software.",
      "Because the output is vector, lines stay sharp at every zoom level. Paper size, color mode, layers and fit-to-page work the same as in DWG to PDF. Conversion runs on a secure server.",
    ],
    steps: [
      "Choose your DXF file.",
      "Pick model space or layouts.",
      "Set the paper size and color.",
      "Convert and download the PDF.",
    ],
    uses: [
      "Sending laser-cutting and CNC drawings to a client for approval",
      "Turning drawings from different CAD programs into a format anyone can open",
      "Archiving technical drawings",
    ],
    tips: [
      "If the drawing looks tiny on the page, make sure “Fit to page” is on.",
      "For technical drawings, black and white usually gives the most readable thin lines.",
    ],
    faq: [
      ["What's the difference between DXF and DWG?", "DWG is AutoCAD's own closed format. DXF is an open format designed for exchange between programs. Our tool accepts both."],
      ["Is the scale kept?", "Yes, proportions are kept in the vector output."],
    ],
  },

  cad_image: {
    intro: [
      "CAD to Image turns DWG, DXF and DWF drawings into PNG, JPG or SVG images. It's ideal for showing a drawing on a website, adding it to a presentation or sending it in a message.",
      "Choose the resolution (DPI) for PNG and JPG. SVG is vector, so it stays sharp at any size and can be used directly on web pages. Conversion runs on a secure server.",
    ],
    steps: [
      "Choose your CAD file.",
      "Pick the output format: PNG, JPG or SVG.",
      "Set the resolution for PNG and JPG.",
      "Convert and download the image.",
    ],
    uses: [
      "Showing project drawings in a portfolio or on a website",
      "Quickly sharing a drawing by message or email",
      "Adding plans or sections to presentations and reports",
    ],
    tips: [
      "150 DPI is usually enough for screens and 300 DPI for print.",
      "For technical drawings, PNG keeps lines cleaner than JPG.",
    ],
    faq: [
      ["What is SVG for?", "SVG is a vector image format. It scales without losing quality in browsers and design tools."],
      ["What if there are several layouts?", "Depending on what you choose to convert, the drawing becomes one or more images."],
    ],
  },

  annotate: {
    intro: [
      "Edit & Annotate lets you draw on a PDF with a pen, highlight text with a marker and add text anywhere on the page. It's perfect for taking notes while reviewing a document or filling in a form.",
      "Pen, marker and text each come in several colors. Every mark is added to the page permanently, and the PDF looks the same in every reader. Everything happens in your browser.",
    ],
    steps: [
      "Open your PDF.",
      "Choose Pen, Marker or Text from the toolbar, and a color.",
      "Draw or highlight on the page, or tap where you want to type and enter your text.",
      "Save when you're done and download the new PDF.",
    ],
    uses: [
      "Adding correction notes to a draft",
      "Highlighting key passages in study notes",
      "Filling in forms digitally that were meant to be printed",
      "Marking up a plan or image",
    ],
    tips: [
      "Use undo to remove a mark you didn't mean to make.",
      "To add a signature, Sign PDF saves it so you don't have to draw it every time.",
    ],
    faq: [
      ["Can I change existing text?", "This tool adds new content on top of the PDF. To change existing text, convert it with PDF to Word and edit it in Word."],
      ["Is my file uploaded?", "No, all editing happens in your browser."],
    ],
  },

  sign: {
    intro: [
      "Sign PDF lets you draw your signature with a finger or mouse and place it anywhere in a document. Sign a contract or form and send it back in seconds, with no printer, scanner or paper.",
      "Your signature is saved in this browser, so you don't need to draw it again next time. Drag it to move it, pull its corner to resize it, or apply it to every page. Neither your signature nor the document is sent to any server.",
    ],
    steps: [
      "Open the PDF you want to sign.",
      "Draw a signature with “New signature” or pick a saved one.",
      "Drag the signature into place and resize it from the corner.",
      "Press “Sign” and download the signed PDF.",
    ],
    uses: [
      "Signing and returning a lease, permission slip or quote approval",
      "Signing school and office forms without printing them",
      "Quickly initialing every page of a document",
    ],
    tips: [
      "Drawing with a finger on a phone usually looks more natural than drawing with a mouse.",
      "If every page needs initials, use “Apply to all pages”.",
    ],
    faq: [
      ["Is this signature legally valid?", "A drawn signature is a simple electronic signature, which is accepted for most everyday paperwork. Some legal processes require a qualified or certificate-based electronic signature instead. For important official matters, ask the other party which kind they need."],
      ["Where is my signature stored?", "Only in this browser. You can delete it any time; it's never sent to a server."],
    ],
  },

  watermark: {
    intro: [
      "Add Watermark stamps text such as “CONFIDENTIAL”, “DRAFT”, “SAMPLE” or your company name across PDF pages. A watermark discourages misuse and makes a document's status clear to everyone.",
      "Choose the text, size, color and opacity (from 5% to 80%), and a diagonal, horizontal or tiled layout. Changes appear instantly in the preview. It runs in your browser.",
    ],
    steps: [
      "Choose your PDF.",
      "Type the watermark text.",
      "Adjust the layout, size, color and opacity while watching the preview.",
      "Press “Add watermark” and download the file.",
    ],
    uses: [
      "Marking draft documents as “DRAFT”",
      "Protecting copies of IDs or deeds with “For X application only”",
      "Adding your company name to proposals and design files",
    ],
    tips: [
      "Writing who a copy of your ID was given to, and why, makes it much harder to misuse.",
      "Keep opacity around 20–30% so the text underneath stays readable.",
    ],
    faq: [
      ["Can the watermark be removed?", "The watermark becomes part of the page content and can't be removed with ordinary PDF readers. Powerful editing tools can still remove it, though."],
      ["Does the document's text stay selectable?", "Yes. The watermark is added on top; the document's own text doesn't change."],
    ],
  },

  page_numbers: {
    intro: [
      "Page Numbers adds a number to every page of a PDF. Choose the position (top or bottom; left, center or right), the format (“3”, “Page 3” or “3 / 12”) and the text size.",
      "Start numbering from any number and skip the cover page. It's ideal for theses, reports and application files that require page numbers. It runs in your browser.",
    ],
    steps: [
      "Choose your PDF.",
      "Tap one of the six positions.",
      "Pick the format, starting number and text size, and tick “Skip cover page” if needed.",
      "Press “Add numbers” and download the file.",
    ],
    uses: [
      "Meeting the page number rules for a thesis or essay",
      "Making merged application files easy to follow",
      "Being able to say “let's look at page 5” in a meeting",
    ],
    tips: [
      "Number pages after merging files so numbering runs continuously from start to finish.",
      "The “3 / 12” format helps the recipient see whether the document is complete.",
    ],
    faq: [
      ["Can the cover page stay unnumbered?", "Yes. “Skip cover page” leaves the first page without a number."],
      ["Will numbers overlap existing text?", "Numbers are placed close to the page edge. On pages with very narrow margins, reduce the text size."],
    ],
  },

  protect: {
    intro: [
      "Protect PDF locks your file with a password. Nobody can open it without the password. Encryption uses AES-256, the standard banks and governments rely on.",
      "It's good practice to encrypt payslips, medical reports, ID copies and contracts before emailing them. Encryption happens in your browser; neither your file nor your password is sent anywhere.",
    ],
    steps: [
      "Choose the PDF you want to protect.",
      "Type a password and repeat it.",
      "Press “Protect” and download the protected file.",
      "Send the password separately from the file, for example by phone.",
    ],
    uses: [
      "Emailing personal and financial documents safely",
      "Protecting client files in cloud storage",
      "Keeping confidential documents on shared computers",
    ],
    tips: [
      "Use at least 10 characters mixing letters, numbers and symbols.",
      "If you forget the password, the file can't be opened. Keep it in a password manager.",
    ],
    faq: [
      ["How secure is it?", "AES-256 can't be broken with any known method. The real risk is a weak password, so choose a long one that's hard to guess."],
      ["Can I re-protect an already encrypted file?", "Yes. The new password replaces the old one."],
      ["Do you store my password?", "No. The password is only used in your browser while encrypting."],
    ],
  },

  unlock: {
    intro: [
      "Unlock PDF removes the password from a PDF whose password you know. You no longer have to type it every time, and merging, compressing and printing become easier.",
      "Bank statements, e-invoices and payslips often arrive password-protected. This tool asks for the password once and creates an unlocked copy. It runs in your browser.",
    ],
    steps: [
      "Choose the encrypted PDF.",
      "Enter its password; the tool checks that it's correct.",
      "Press “Remove password” and download the unlocked file.",
    ],
    uses: [
      "Archiving monthly statements that arrive with a password",
      "Merging an encrypted document with other PDFs",
      "Printing a file that its password prevented you from printing",
    ],
    tips: [
      "Keep the unlocked copy only on devices you trust.",
    ],
    faq: [
      ["Can it open a file whose password I don't know?", "No. This tool is only for files whose password you know; it doesn't crack passwords."],
      ["Does my original file change?", "No, a new unlocked copy is created."],
    ],
  },
};
