# MDCAN Conference Receipt Generator

🌐 **Live Application**: [https://astrobsm.github.io/bdmpayment_reciept/](https://astrobsm.github.io/bdmpayment_reciept/)

A professional mobile-first web application for generating payment receipts for the MDCAN 14th Biennial Delegates' Meeting and Scientific Conference.

**Conference Details:**
- **Date:** 1st - 6th September 2025
- **Venue:** Multipurpose Hall, International Conference Center, Enugu

## 🚀 Quick Start

**Access the live application**: [https://astrobsm.github.io/bdmpayment_reciept/](https://astrobsm.github.io/bdmpayment_reciept/)

1. Fill in participant details
2. Enter payment amount  
3. Generate and preview receipt
4. Download as professional PDF

## ✨ Features

- **📱 Mobile-First Design**: Optimized for all devices
- **🖼️ Logo Integration**: MDCAN branding in all receipts
- **📄 PDF Export**: Professional receipt generation
- **✅ Form Validation**: Comprehensive input validation
- **🎨 Professional Styling**: Clean, modern interface

## How to Use

1. **Open the Application**: Open `index.html` in a web browser
2. **Fill the Form**:
   - Enter participant name
   - Enter institution name
   - Enter payment amount in Nigerian Naira (NGN)
   - Select payment date (defaults to today)
   - Choose payment method
3. **Generate Receipt**: Click "Generate Receipt" to preview
4. **Download PDF**: Click "Download as PDF" to save the receipt
5. **Edit if Needed**: Use "Edit Receipt" to modify information

## Project Structure

```
payment receipt mdcan/
├── index.html          # Main HTML file
├── styles.css          # CSS styles (mobile-first)
├── script.js           # JavaScript functionality
├── assets/
│   └── mdcan-logo.png  # Conference logo
├── .github/
│   └── copilot-instructions.md
└── README.md           # This file
```

## Technologies Used

- **HTML5**: Semantic markup and form handling
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript ES6+**: Dynamic functionality and PDF generation
- **jsPDF**: Client-side PDF generation library

## Features in Detail

### Mobile-First Design
- Responsive layout that works on all screen sizes
- Touch-friendly interface elements
- Optimized typography and spacing for mobile devices

### Receipt Generation
- Unique receipt numbering system
- Professional formatting with conference branding
- Comprehensive participant and payment information
- Timestamp for generation tracking

### PDF Export
- High-quality PDF generation using jsPDF
- Proper formatting and typography
- Automatic file naming with receipt number and participant name
- Professional layout suitable for official documentation

### Form Validation
- Real-time input validation
- Required field checking
- Numeric validation for payment amounts
- Error messaging with user-friendly notifications

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Optimized experience

## Setup Instructions

1. Clone or download the project files
2. Ensure the MDCAN logo is placed in `assets/mdcan-logo.png`
3. Open `index.html` in a web browser
4. No additional setup or dependencies required

## Customization

### Styling
- Modify `styles.css` to change colors, fonts, or layout
- The design uses CSS custom properties for easy theming
- Mobile-first approach ensures compatibility across devices

### Receipt Format
- Edit the receipt template in `script.js`
- Modify the PDF generation function for different layouts
- Add or remove fields as needed

### Branding
- Replace the logo in `assets/mdcan-logo.png`
- Update conference details in the HTML and JavaScript files
- Modify colors and styling to match organizational branding

## Development Notes

- The application is entirely client-side (no server required)
- All data processing happens in the browser
- No data is stored or transmitted externally
- PDF generation uses the jsPDF library loaded from CDN

## License

This project is created for the Medical and Dental Consultants Association of Nigeria (MDCAN) 14th Biennial Delegates' Meeting and Scientific Conference.

## Support

For technical support or feature requests, please contact the development team or conference organizers.