//**********************************
// Page        : Excel & PDF 다운로드(Devextreme React Grid)
// Creator     : Choi Sung il
//**********************************

//jsPDF & ExcelJS & FileSaver
import { jsPDF } from 'jspdf';
import ExcelJS from 'exceljs';
import saveAs from 'file-saver';

import { exportDataGrid as exportDataGridExcel } from 'devextreme/excel_exporter';
import { exportDataGrid as exportDataGridPdf } from 'devextreme/pdf_exporter';

/**
 * 엑셀 다운로드 (단건 다운로드)
 * @param dataGridRef - DataGrid 컴포넌트의 참조
 * @param filename - 저장할 파일 이름
 **/
export function fn_downloadExcel(dataGridRef: any, filename: string) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('sheet1');

    exportDataGridExcel({
        component: dataGridRef,
        worksheet: worksheet,
        autoFilterEnabled: true,
    }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), filename + '.xlsx');
        });
    });
};

/**
 * 엑셀 다운로드 (다건 다운로드)
 * @param dataGridRef - DataGrid 컴포넌트들의 참조 배열
 * @param filename - 저장할 파일 이름
 **/
export function fn_downloadMultiExcel(dataGridRef: any[], filename: string) {
    const workbook = new ExcelJS.Workbook();

    const exportPromises = dataGridRef.map((ref, index) => {
        const worksheet = workbook.addWorksheet(`Sheet${index + 1}`);
        return exportDataGridExcel({
            component: ref,
            worksheet: worksheet,
            autoFilterEnabled: true,
        });
    });

    Promise.all(exportPromises).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), filename + '.xlsx');
        });
    });
};

/**
 * PDF 다운로드 (단건 다운로드)
 * @param dataGridRef - DataGrid 컴포넌트의 참조
 * @param filename - 저장할 파일 이름
 **/
export function fn_downloadPdf(dataGridRef: any, filename: string) {
    const doc = new jsPDF();

    exportDataGridPdf({
        jsPDFDocument: doc,
        component: dataGridRef,
    }).then(() => {
        doc.save(filename + '.pdf');
    });
};