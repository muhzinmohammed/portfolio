# Resume Setup Instructions

## How to Add Your Resume

1. **Prepare your resume PDF**

   - Export your resume as a PDF file
   - Name it `resume.pdf` (lowercase)

2. **Place the file**

   - Copy your `resume.pdf` file
   - Paste it into the `public/` folder of this project
   - The path should be: `my-portfolio/public/resume.pdf`

3. **Verify it works**
   - The resume download button will automatically work once the file is in place
   - Click the "Download Resume" button to test

## Alternative: Using a Different File Name

If you want to use a different filename:

1. Place your resume PDF in the `public/` folder with your desired name
2. Open `src/components/ui/ResumeButton.tsx`
3. Find this line:
   ```tsx
   link.href = "/resume.pdf";
   ```
4. Change it to match your filename:
   ```tsx
   link.href = "/your-resume-name.pdf";
   ```

## File Size Recommendation

- Keep your resume PDF under 2MB for faster downloads
- Optimize the PDF if it's too large
