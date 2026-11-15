// import React, { useState, useEffect } from "react";
// import { FaRegFilePdf } from "react-icons/fa";
// import { BsFiletypeCsv } from "react-icons/bs";
// import { IoPrint } from "react-icons/io5";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";
// import { CSVLink } from "react-csv";
// import Payslip from "./Payslip"; // Ensure Payslip component is imported

// function Main() {
//   const sections = [{ name: "Payslips", id: "payslip" }]; // Only necessary section

//   const [currentSection, setCurrentSection] = useState(0);
//   const [earningsData, setEarningsData] = useState([]);
//   const [deductionsData, setDeductionsData] = useState([]);

//   useEffect(() => {
//     const sectionElement = document.getElementById(sections[currentSection].id);
//     if (sectionElement) {
//       sectionElement.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     }
//   }, [currentSection, sections]);

//   useEffect(() => {
//     const earningsDataString = localStorage.getItem("earningsData");
//     if (earningsDataString) {
//       setEarningsData(JSON.parse(earningsDataString));
//     }
//   }, []);

//   useEffect(() => {
//     const deductionsDataString = localStorage.getItem("deductionsData");
//     if (deductionsDataString) {
//       setDeductionsData(JSON.parse(deductionsDataString));
//     }
//   }, []);

//   const handlePDFDownload = () => {
//     const input = document.getElementById(sections[currentSection].id);
//     if (!input) {
//       console.error("Element not found.");
//       return;
//     }

//     html2canvas(input)
//       .then((canvas) => {
//         const imgData = canvas.toDataURL("image/png");
//         const pdf = new jsPDF();
//         const imgWidth = 210;
//         const pageHeight = 295;
//         const imgHeight = (canvas.height * imgWidth) / canvas.width;
//         let heightLeft = imgHeight;

//         pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
//         heightLeft -= pageHeight;

//         while (heightLeft >= 0) {
//           pdf.addPage();
//           pdf.addImage(
//             imgData,
//             "PNG",
//             0,
//             heightLeft - imgHeight,
//             imgWidth,
//             imgHeight
//           );
//           heightLeft -= pageHeight;
//         }

//         pdf.save(`${sections[currentSection].name}.pdf`);
//       })
//       .catch((error) => {
//         console.error("Error generating PDF: ", error);
//       });
//   };

//   const handlePrint = () => {
//     const input = document.getElementById(sections[currentSection].id);
//     if (!input) {
//       console.error("Element not found.");
//       return;
//     }

//     html2canvas(input)
//       .then((canvas) => {
//         const imgData = canvas.toDataURL("image/png");

//         // Create a hidden iframe
//         const iframe = document.createElement("iframe");
//         iframe.style.position = "absolute";
//         iframe.style.width = "0";
//         iframe.style.height = "0";
//         iframe.style.border = "none";

//         // Append the iframe to the document body
//         document.body.appendChild(iframe);

//         // Write the content into the iframe
//         const doc = iframe.contentWindow?.document || iframe.contentDocument;
//         if (doc) {
//           doc.open();
//           doc.write("<html><head><title>Print Payslip</title></head><body>");
//           doc.write(`<img src="${imgData}" style="width:100%;"/>`);
//           doc.write("</body></html>");
//           doc.close();
//         }

//         // Trigger print dialog
//         iframe.contentWindow?.focus();
//         iframe.contentWindow?.print();

//         // Clean up: remove the iframe after printing
//         setTimeout(() => {
//           document.body.removeChild(iframe);
//         }, 1000);
//       })
//       .catch((error) => {
//         console.error("Error generating print preview: ", error);
//       });
//   };

//   const convertToCSV = (headers, data) => {
//     const headerRow = headers.join(",");
//     const bodyRows = data.map((row) =>
//       Object.values(row)
//         .map((value) => `${value}`)
//         .join(",")
//     );
//     return [headerRow, ...bodyRows].join("\n");
//   };

//   const earningsCSV = convertToCSV(["S.No", "Earnings", "Total"], earningsData);
//   const deductionsCSV = convertToCSV(
//     ["S.No", "Deductions", "Total"],
//     deductionsData
//   );

//   const csvData = [
//     { title: "Earnings", data: earningsCSV },
//     { title: "Deductions", data: deductionsCSV },
//   ];

//   return (
//     <div id="main" className="p-4 mt-4 min-h-screen">
//       <div className="">
//         <span className="text-[#2A546D] text-sm text-wrap lg:text-lg font-semibold">
//           Employee / Payroll / Payslips
//         </span>
//       </div>
//       <div id="submain1" className="flex md:flex-row justify-end ">
//         <div className="w-auto mt-[30px] h-[40px] md:h-[55px]  rounded-lg bg-[#2a546d] flex  ">
//           {[
//             // {
//             //   component: (
//             //     <CSVLink
//             //       data={csvData.map((csv) => ({
//             //         data: csv.data,
//             //         filename: `payslip_${csv.title}.csv`,
//             //       }))}
//             //       className="w-[40px] md:w-[100px] h-[40px] md:h-[55px] flex justify-center items-center bg-[#2A546D] rounded-l-lg"
//             //       target="_blank"
//             //     >
//             //       <BsFiletypeCsv className="text-white w-6 md:w-7 h-6 md:h-7" />
//             //     </CSVLink>
//             //   ),
//             // },
//             {
//               icon: (
//                 <FaRegFilePdf className="text-white w-6 md:w-7 h-6 md:h-7" />
//               ),
//               onClick: handlePDFDownload,
//             },
//             {
//               icon: <IoPrint className="text-white w-6 md:w-7 h-6 md:h-7" />,
//               onClick: handlePrint, // Print functionality added here
//             },
//           ].map((button, index) => (
//             <div
//               key={index}
//               className={`w-[40px] md:w-[100px] h-[40px] md:h-[55px] flex    justify-center items-center  ${
//                 index !== 1 ? "border-r-2" : ""
//               } ${
//                 index === 0 ? "rounded-l-lg" : index === 1 ? " rounded-lg" : ""
//               }`}
//             >
//               {button.component ? (
//                 button.component
//               ) : (
//                 <button onClick={button.onClick}>{button.icon}</button>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       <div>{currentSection === 0 && <Payslip />}</div>
//     </div>
//   );
// }

// export default Main;








import React, { useState } from "react";
import { FaRegFilePdf } from "react-icons/fa";
import { IoPrint } from "react-icons/io5";
import { FiFileText } from "react-icons/fi";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Payslip from "./Payslip";

const Main = () => {
  const [busy, setBusy] = useState("");

  const handlePDFDownload = async () => {
    const input = document.getElementById("payslip");
    if (!input) return;
    setBusy("pdf");
    try {
      const canvas = await html2canvas(input);
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      while (heightLeft >= 0) {
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, heightLeft - imgHeight, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save("Payslip.pdf");
    } catch (err) {
      console.error(err);
    } finally {
      setBusy("");
    }
  };

  const handlePrint = async () => {
    const input = document.getElementById("payslip");
    if (!input) return;
    setBusy("print");
    try {
      const canvas = await html2canvas(input);
      const imgData = canvas.toDataURL("image/png");
      const iframe = document.createElement("iframe");
      iframe.style.cssText = "position:absolute;width:0;height:0;border:none;";
      document.body.appendChild(iframe);
      const doc = iframe.contentWindow?.document || iframe.contentDocument;
      if (doc) {
        doc.open();
        doc.write("<html><head><title>Print Payslip</title></head><body>");
        doc.write(`<img src="${imgData}" style="width:100%;"/>`);
        doc.write("</body></html>");
        doc.close();
      }
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => document.body.removeChild(iframe), 1000);
    } catch (err) {
      console.error(err);
    } finally {
      setBusy("");
    }
  };

  return (
    <div className="p-4 mt-4 min-h-screen pb-10 relative">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[340px] -z-10"
        style={{
          background: `radial-gradient(ellipse 800px 260px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%),
                       radial-gradient(ellipse 700px 220px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.05), transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Employee · Payroll · Payslips
          </p>
          <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            My Payslips
          </h1>
          <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
            <FiFileText size={13} className="text-primary" />
            View, download, or print your monthly payslips
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePDFDownload}
            disabled={busy !== ""}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200
                       text-slate-700 text-[13px] font-bold hover:border-primary hover:text-primary
                       active:scale-[0.97] disabled:opacity-50 transition-all shadow-sm"
          >
            {busy === "pdf" ? (
              <div className="w-3.5 h-3.5 border-2 border-slate-300 border-t-slate-700 rounded-full animate-spin" />
            ) : (
              <FaRegFilePdf size={13} />
            )}
            PDF
          </button>
          <button
            onClick={handlePrint}
            disabled={busy !== ""}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground
                       text-[13px] font-bold hover:bg-primary-hover active:scale-[0.97]
                       disabled:opacity-50 shadow-lg shadow-primary/30 transition-all"
          >
            {busy === "print" ? (
              <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            ) : (
              <IoPrint size={13} />
            )}
            Print
          </button>
        </div>
      </div>

      <div id="payslip">
        <Payslip />
      </div>
    </div>
  );
};

export default Main;