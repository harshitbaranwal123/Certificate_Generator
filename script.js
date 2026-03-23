function generateCertificate() {
  let name = document.getElementById("name").value;
  let course = document.getElementById("course").value;
  let date = document.getElementById("date").value;

  document.getElementById("certName").innerText = name;
  document.getElementById("certCourse").innerText = course;
  document.getElementById("certDate").innerText = date;
}

async function downloadPDF() {
  const certificate = document.getElementById('certificate');
  
  try {
    // Capture certificate as canvas
    const canvas = await html2canvas(certificate, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    });
    
    // Initialize jsPDF
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // Dimensions
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    
    // Add first page
    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    
    // Add more pages if needed
    while (heightLeft >= 0) {
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, -heightLeft, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }
    
    // Download
    pdf.save('certificate.pdf');
  } catch (error) {
    console.error('Download failed:', error);
    alert('Download failed. Check console for details.');
  }
}
