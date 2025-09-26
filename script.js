// MDCAN Conference Receipt Generator JavaScript

class ReceiptGenerator {
    constructor() {
        this.form = document.getElementById('receiptForm');
        this.previewSection = document.getElementById('previewSection');
        this.receiptPreview = document.getElementById('receiptPreview');
        this.downloadButton = document.getElementById('downloadPDF');
        this.editButton = document.getElementById('editReceipt');
        
        this.receiptData = null;
        this.receiptNumber = null;
        
        this.init();
    }

    init() {
        // Set default date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('paymentDate').value = today;
        
        // Add event listeners
        this.form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        this.downloadButton.addEventListener('click', () => this.downloadPDF());
        this.editButton.addEventListener('click', () => this.editReceipt());
        
        // Generate receipt number on page load
        this.generateReceiptNumber();
        
        // Preload logo for better PDF generation
        this.preloadLogo();
    }

    preloadLogo() {
        const img = new Image();
        img.onload = () => {
            console.log('Logo preloaded successfully');
        };
        img.onerror = () => {
            console.warn('Logo preload failed');
        };
        img.src = 'assets/mdcan-logo.png';
    }

    generateReceiptNumber() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        
        this.receiptNumber = `MDCAN-${year}${month}${day}-${random}`;
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(this.form);
        this.receiptData = {
            participantName: formData.get('participantName').trim(),
            institution: formData.get('institution').trim(),
            amount: parseFloat(formData.get('amount')),
            paymentDate: formData.get('paymentDate'),
            paymentMethod: formData.get('paymentMethod'),
            receiptNumber: this.receiptNumber
        };

        // Validate data
        if (!this.validateData()) {
            return;
        }

        // Generate and show preview
        this.generatePreview();
        this.showPreview();
    }

    validateData() {
        const { participantName, institution, amount } = this.receiptData;
        
        if (!participantName || participantName.length < 2) {
            this.showError('Please enter a valid participant name (at least 2 characters).');
            return false;
        }
        
        if (!institution || institution.length < 2) {
            this.showError('Please enter a valid institution name (at least 2 characters).');
            return false;
        }
        
        if (!amount || amount <= 0) {
            this.showError('Please enter a valid payment amount greater than 0.');
            return false;
        }
        
        return true;
    }

    generatePreview() {
        const { participantName, institution, amount, paymentDate, paymentMethod, receiptNumber } = this.receiptData;
        
        // Format amount with commas
        const formattedAmount = this.formatCurrency(amount);
        
        // Format date
        const formattedDate = this.formatDate(paymentDate);
        
        this.receiptPreview.innerHTML = `
            <div class="receipt-header">
                <img src="assets/mdcan-logo.png" alt="MDCAN Logo" class="receipt-logo" onerror="this.style.display='none'">
                <div class="receipt-title">MEDICAL AND DENTAL CONSULTANTS ASSOCIATION OF NIGERIA (MDCAN)</div>
                <div class="receipt-subtitle">14th Biennial Delegates' Meeting and Scientific Conference</div>
                <div class="receipt-subtitle">1st - 6th September 2025</div>
                <div class="receipt-subtitle">Multipurpose Hall, International Conference Center, Enugu</div>
                <div class="receipt-subtitle">PAYMENT RECEIPT</div>
            </div>
            
            <div class="receipt-body">
                <div class="receipt-row">
                    <span class="receipt-label">Receipt No:</span>
                    <span class="receipt-value">${receiptNumber}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Date:</span>
                    <span class="receipt-value">${formattedDate}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Participant Name:</span>
                    <span class="receipt-value">${participantName}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Institution:</span>
                    <span class="receipt-value">${institution}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Payment Method:</span>
                    <span class="receipt-value">${paymentMethod}</span>
                </div>
                <div class="receipt-row receipt-amount">
                    <span class="receipt-label">Amount Paid:</span>
                    <span class="receipt-value">₦${formattedAmount}</span>
                </div>
            </div>
            
            <div class="receipt-footer">
                <p><strong>Thank you for your payment!</strong></p>
                <p>This receipt serves as proof of payment for the MDCAN 14th Biennial Conference.</p>
                <p>For inquiries, please contact the conference secretariat.</p>
                <p>Generated on: ${new Date().toLocaleString()}</p>
            </div>
        `;
    }

    showPreview() {
        this.previewSection.style.display = 'block';
        this.previewSection.scrollIntoView({ behavior: 'smooth' });
    }

    editReceipt() {
        this.previewSection.style.display = 'none';
        this.form.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('participantName').focus();
    }

    async downloadPDF() {
        try {
            // Show loading state
            const originalText = this.downloadButton.textContent;
            this.downloadButton.innerHTML = '<span class="loading"></span> Generating PDF...';
            this.downloadButton.disabled = true;

            // Wait a bit for the loading animation to show
            await new Promise(resolve => setTimeout(resolve, 500));

            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            const { participantName, institution, amount, paymentDate, paymentMethod, receiptNumber } = this.receiptData;
            
            // Load and embed the logo
            const logoData = await this.getLogoAsBase64();
            
            // Set up fonts and colors
            doc.setFont('helvetica');
            
            // Add logo if available
            if (logoData) {
                // Add logo - centered at top
                const logoWidth = 25;
                const logoHeight = 25;
                const logoX = (210 - logoWidth) / 2; // Center horizontally (A4 width is 210mm)
                doc.addImage(logoData, 'PNG', logoX, 15, logoWidth, logoHeight);
            }
            
            // Header (adjusted position to accommodate logo)
            const headerStartY = logoData ? 50 : 30;
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('MEDICAL AND DENTAL CONSULTANTS', 105, headerStartY, { align: 'center' });
            doc.text('ASSOCIATION OF NIGERIA (MDCAN)', 105, headerStartY + 10, { align: 'center' });
            
            doc.setFontSize(14);
            doc.text('14th Biennial Delegates\' Meeting and Scientific Conference', 105, headerStartY + 25, { align: 'center' });
            
            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            doc.text('1st - 6th September 2025', 105, headerStartY + 35, { align: 'center' });
            doc.text('Multipurpose Hall, International Conference Center, Enugu', 105, headerStartY + 45, { align: 'center' });
            
            doc.setFontSize(18);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(44, 90, 160);
            doc.text('PAYMENT RECEIPT', 105, headerStartY + 60, { align: 'center' });
            
            // Reset color
            doc.setTextColor(0, 0, 0);
            
            // Receipt details (adjusted position)
            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            
            let yPosition = logoData ? 135 : 115;
            const lineHeight = 8;
            
            // Receipt information
            doc.setFont('helvetica', 'bold');
            doc.text('Receipt No:', 20, yPosition);
            doc.setFont('helvetica', 'normal');
            doc.text(receiptNumber, 70, yPosition);
            
            yPosition += lineHeight;
            doc.setFont('helvetica', 'bold');
            doc.text('Date:', 20, yPosition);
            doc.setFont('helvetica', 'normal');
            doc.text(this.formatDate(paymentDate), 70, yPosition);
            
            yPosition += lineHeight * 1.5;
            doc.setFont('helvetica', 'bold');
            doc.text('Participant Name:', 20, yPosition);
            doc.setFont('helvetica', 'normal');
            doc.text(participantName, 70, yPosition);
            
            yPosition += lineHeight;
            doc.setFont('helvetica', 'bold');
            doc.text('Institution:', 20, yPosition);
            doc.setFont('helvetica', 'normal');
            doc.text(institution, 70, yPosition);
            
            yPosition += lineHeight;
            doc.setFont('helvetica', 'bold');
            doc.text('Payment Method:', 20, yPosition);
            doc.setFont('helvetica', 'normal');
            doc.text(paymentMethod, 70, yPosition);
            
            // Amount (highlighted)
            yPosition += lineHeight * 2;
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(44, 90, 160);
            doc.text('Amount Paid:', 20, yPosition);
            doc.text(`₦${this.formatCurrency(amount)}`, 70, yPosition);
            
            // Footer
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            
            yPosition += 30;
            doc.text('Thank you for your payment!', 105, yPosition, { align: 'center' });
            
            yPosition += 6;
            doc.text('This receipt serves as proof of payment for the MDCAN 14th Biennial Conference.', 105, yPosition, { align: 'center' });
            
            yPosition += 6;
            doc.text('For inquiries, please contact the conference secretariat.', 105, yPosition, { align: 'center' });
            
            yPosition += 15;
            doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, yPosition, { align: 'center' });
            
            // Save the PDF
            const filename = `MDCAN_Receipt_${receiptNumber}_${participantName.replace(/\s+/g, '_')}.pdf`;
            doc.save(filename);
            
            // Success message
            this.showSuccess('Receipt downloaded successfully!');
            
        } catch (error) {
            console.error('Error generating PDF:', error);
            this.showError('Error generating PDF. Please try again.');
        } finally {
            // Reset button state
            this.downloadButton.textContent = originalText;
            this.downloadButton.disabled = false;
        }
    }

    formatCurrency(amount) {
        return amount.toLocaleString('en-NG', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    async getLogoAsBase64() {
        return new Promise((resolve) => {
            // First try to get the logo from the existing img element in the page
            const existingLogo = document.querySelector('img[src*="mdcan-logo"]');
            
            if (existingLogo && existingLogo.complete && existingLogo.naturalWidth > 0) {
                // Logo is already loaded, use it
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                
                canvas.width = existingLogo.naturalWidth;
                canvas.height = existingLogo.naturalHeight;
                
                ctx.drawImage(existingLogo, 0, 0);
                const dataURL = canvas.toDataURL('image/png');
                resolve(dataURL);
                return;
            }
            
            // If not loaded, create a new image
            const img = new Image();
            
            img.onload = function() {
                try {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    
                    // Set canvas size to match image
                    canvas.width = this.naturalWidth;
                    canvas.height = this.naturalHeight;
                    
                    // Draw image on canvas
                    ctx.drawImage(this, 0, 0);
                    
                    // Convert to base64
                    const dataURL = canvas.toDataURL('image/png');
                    console.log('Logo loaded successfully for PDF');
                    resolve(dataURL);
                } catch (error) {
                    console.warn('Error processing logo for PDF:', error);
                    resolve(null);
                }
            };
            
            img.onerror = function(error) {
                console.warn('Logo could not be loaded for PDF:', error);
                resolve(null);
            };
            
            // Try both relative and absolute paths
            img.src = 'assets/mdcan-logo.png';
            
            // Add timeout as fallback
            setTimeout(() => {
                if (!img.complete) {
                    console.warn('Logo loading timeout for PDF');
                    resolve(null);
                }
            }, 5000);
        });
    }

    showMessage(message, type) {
        // Remove any existing messages
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 15px 25px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            animation: slideDown 0.3s ease;
            max-width: 90%;
            text-align: center;
        `;
        
        if (type === 'error') {
            messageDiv.style.background = 'linear-gradient(135deg, #dc3545, #c82333)';
        } else {
            messageDiv.style.background = 'linear-gradient(135deg, #28a745, #20833a)';
        }
        
        messageDiv.textContent = message;
        
        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideDown {
                from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                to { transform: translateX(-50%) translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(messageDiv);
        
        // Remove message after 4 seconds
        setTimeout(() => {
            messageDiv.style.animation = 'slideUp 0.3s ease forwards';
            setTimeout(() => {
                messageDiv.remove();
                style.remove();
            }, 300);
        }, 4000);
        
        // Add slideUp animation
        style.textContent += `
            @keyframes slideUp {
                from { transform: translateX(-50%) translateY(0); opacity: 1; }
                to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
            }
        `;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ReceiptGenerator();
});

// Handle logo loading error
document.addEventListener('DOMContentLoaded', () => {
    const logos = document.querySelectorAll('img[src*="mdcan-logo"]');
    logos.forEach(logo => {
        logo.addEventListener('error', function() {
            // If logo fails to load, replace with a placeholder
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjMkM1QUEwIi8+Cjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TURDQU48L3RleHQ+Cjwvc3ZnPgo=';
            this.alt = 'MDCAN Logo';
        });
    });
});