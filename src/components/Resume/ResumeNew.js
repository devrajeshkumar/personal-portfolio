import React, { useEffect, useState } from 'react';
import { Container, Row } from 'react-bootstrap';
import { AiOutlineDownload } from 'react-icons/ai';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import resumePdf from '../../Assets/RAJESH_NITP.pdf';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const MAX_PAGE_WIDTH = 900;

function getPageWidth() {
  return Math.min(window.innerWidth - 48, MAX_PAGE_WIDTH);
}

function ResumeNew() {
  const [pageWidth, setPageWidth] = useState(getPageWidth);
  const [numPages, setNumPages] = useState(null);

  useEffect(() => {
    const onResize = () => setPageWidth(getPageWidth());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const downloadButton = (
    <a href={resumePdf} download className="btn-gradient">
      <AiOutlineDownload /> Download CV
    </a>
  );

  return (
    <Container fluid className="page-section resume-section">
      <Container>
        <div className="text-center">
          <span className="section-eyebrow">Curriculum vitae</span>
          <h1 className="section-title">
            My <span className="gradient-text">resume</span>
          </h1>
        </div>
        <Row className="resume-toolbar">{downloadButton}</Row>

        <Document
          file={resumePdf}
          onLoadSuccess={({ numPages: count }) => setNumPages(count)}
          loading={<p className="resume-loading text-center">Loading resume…</p>}
          className="resume-pages"
        >
          {numPages &&
            Array.from({ length: numPages }, (_, index) => (
              <Page
                key={`page-${index + 1}`}
                pageNumber={index + 1}
                width={pageWidth}
              />
            ))}
        </Document>

        <Row className="resume-toolbar mt-4">{downloadButton}</Row>
      </Container>
    </Container>
  );
}

export default ResumeNew;
