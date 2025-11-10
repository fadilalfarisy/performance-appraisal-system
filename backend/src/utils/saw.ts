import path from "path";
import fs from "fs";
import PdfPrinter from "pdfmake";

export type EmployeeType = {
  NIP: string;
  full_name: string;
  report_id: string;
  criteria_1: number;
  criteria_2: number;
  criteria_3: number;
  criteria_4: number;
  criteria_5: number;
  criteria_6: number;
};

export type CriteriaType = {
  criteria_id: string;
  criteria: string;
  weight: number;
  description: string;
  criteria_type: "BENEFIT" | "COST";
};

type RankingType = {
  NIP: string;
  full_name: string;
  criteria_1: number;
  criteria_2: number;
  criteria_3: number;
  criteria_4: number;
  criteria_5: number;
  criteria_6: number;
  score: number;
  rank: number;
};

export type ReportData = {
  id: string;
  report_date: string;
  department: string;
  ranking: RankingType[];
};

export const normalizeData = (
  data: EmployeeType[],
  criteriaList: CriteriaType[]
): Record<string, number | string>[] => {
  const criteriaKeys = criteriaList.map((_, idx) => `criteria_${idx + 1}`);

  const maxValues: Record<string, number> = {};
  const minValues: Record<string, number> = {};

  criteriaKeys.forEach((key) => {
    const values = data.map((e) => e[key as keyof EmployeeType] as number);
    maxValues[key] = Math.max(...values);
    minValues[key] = Math.min(...values);
  });

  return data.map((employee) => {
    const normalizedEmployee: Record<string, number | string> = {
      NIP: employee.NIP,
    };

    criteriaKeys.forEach((key, idx) => {
      const value = (employee[key as keyof EmployeeType] as number) || 0;
      const type = criteriaList[idx].criteria_type;

      if (type === "BENEFIT") {
        normalizedEmployee[key] =
          maxValues[key] > 0
            ? parseFloat((value / maxValues[key]).toFixed(4))
            : 0;
      } else if (type === "COST") {
        normalizedEmployee[key] =
          value > 0 ? parseFloat((minValues[key] / value).toFixed(4)) : 0;
      }
    });

    return normalizedEmployee;
  });
};

export const calculateSAW = (
  data: EmployeeType[],
  criteriaList: CriteriaType[]
) => {
  const normalizedData = normalizeData(data, criteriaList);

  return normalizedData
    .map((employee) => {
      let finalScore = 0;

      criteriaList.forEach(({ weight }, idx) => {
        const key = `criteria_${idx + 1}`;
        const weightedValue = (employee[key] as number) * (weight / 100);
        finalScore += parseFloat(weightedValue.toFixed(4));
      });

      return {
        NIP: employee.NIP.toString(),
        score: parseFloat(finalScore.toFixed(4)),
        originalValues: data.find((e) => e.NIP === String(employee.NIP)),
      };
    })
    .sort((a, b) => b.score - a.score); //descending by score
};

export const rankingEmployee = (
  data: EmployeeType[],
  criteriaList: CriteriaType[]
) => {
  const calculatedSAW = calculateSAW(data, criteriaList);

  calculatedSAW.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    const sortedCriteria = [...criteriaList].sort(
      (c1, c2) => c2.weight - c1.weight
    );

    for (let i = 0; i < sortedCriteria.length; i++) {
      const idx = criteriaList.findIndex(
        (c) => c.criteria_id === sortedCriteria[i].criteria_id
      );
      const key = `criteria_${idx + 1}`;

      const aValue = (a.originalValues as any)[key] ?? 0;
      const bValue = (b.originalValues as any)[key] ?? 0;

      if (aValue !== bValue) {
        if (sortedCriteria[i].criteria_type === "BENEFIT") {
          return bValue - aValue;
        } else {
          return aValue - bValue;
        }
      }
    }

    return 0;
  });

  // Ranking employee by final score
  let currentRank = 0;
  let previousScore = -1;

  return calculatedSAW.map((employee, index) => {
    if (employee.score !== previousScore) {
      currentRank = index + 1;
      previousScore = employee.score;
    }

    return {
      rank: currentRank,
      score: employee.score,
      ...employee.originalValues,
    };
  });
};

const fonts = {
  Roboto: {
    normal: path.resolve("assets/fonts/Inter-Regular.ttf"),
    bold: path.resolve("assets/fonts/Inter-Medium.ttf"),
  },
};

const printer = new PdfPrinter(fonts);

export async function generatePerformanceReportPDF(
  data: ReportData,
  criteria: CriteriaType[]
) {
  const reportDate = new Date(data.report_date).toLocaleDateString("id-ID");

  // Table header
  const tableBody: any[] = [
    [
      { text: "NIP", bold: true },
      { text: "Name", bold: true },
      { text: "C1", bold: true },
      { text: "C2", bold: true },
      { text: "C3", bold: true },
      { text: "C4", bold: true },
      { text: "C5", bold: true },
      { text: "C6", bold: true },
      { text: "Score", bold: true },
      { text: "Rank", bold: true },
    ],
    ...data.ranking.map((item) => [
      item.NIP,
      item.full_name,
      { text: item.criteria_1, fillColor: getCellColor(item.criteria_1, 3) },
      { text: item.criteria_2, fillColor: getCellColor(item.criteria_2, 3) },
      { text: item.criteria_3, fillColor: getCellColor(item.criteria_3, 2) },
      { text: item.criteria_4, fillColor: getCellColor(item.criteria_4, 3) },
      { text: item.criteria_5, fillColor: getCellColor(item.criteria_5, 2) },
      { text: item.criteria_6, fillColor: getCellColor(item.criteria_6, 2) },
      {
        text: item.score.toFixed(4),
        fillColor: getCellColor(item.score, 0.7),
      },
      item.rank,
    ]),
  ];

  // Criteria list
  const criteriaTableBody: any[] = [
    [
      { text: "Code", bold: true },
      { text: "Criteria", bold: true },
      { text: "Weight (%)", bold: true },
    ],
    ...criteria.map((item, index) => [
      `C${index + 1}`,
      item.criteria,
      `${item.weight}%`,
    ]),
  ];

  const docDefinition: any = {
    content: [
      { text: "REPORT EMPLOYEE PERFORMANCE ASSESSMENT", style: "header" },
      {
        canvas: [{ type: "line", x1: 0, y1: 0, x2: 520, y2: 0, lineWidth: 2 }],
      },
      { text: "\n" },
      {
        stack: [
          { text: `Report ID    : ${data.id}`, margin: [0, 2, 0, 0] },
          { text: `Report Date  : ${reportDate}`, margin: [0, 2, 0, 0] },
          { text: `Department   : ${data.department}`, margin: [0, 2, 0, 0] },
        ],
        margin: [0, 0, 0, 20],
      },

      { text: "Criteria and Preferences", style: "sectionHeader" },
      {
        table: {
          widths: [40, "*", 60],
          body: criteriaTableBody,
        },
        layout: "lightHorizontalLines",
        margin: [0, 5, 0, 20],
      },

      { text: "Employee Scores", style: "sectionHeader" },
      {
        table: {
          headerRows: 1,
          widths: ["*", "*", 30, 30, 30, 30, 30, 30, 50, 30],
          body: tableBody,
        },
        layout: {
          fillColor: (rowIndex: number) => (rowIndex === 0 ? "white" : null),
        },
      },
    ],
    styles: {
      header: {
        fontSize: 18,
        bold: true,
        alignment: "center",
        margin: [0, 0, 0, 10],
      },
      sectionHeader: {
        bold: true,
        fontSize: 13,
        margin: [0, 10, 0, 5],
      },
    },
    pageMargins: [40, 60, 40, 40],
  };

  const pdfDoc = printer.createPdfKitDocument(docDefinition);

  const REPO_PATH = process.env.REPO_PATH || path.join(__dirname, "../../repo");
  const fileName = `report-${data.id}.pdf`;

  const outputPath = path.join(REPO_PATH, fileName);

  new Promise((resolve, reject) => {
    const writeStream = fs.createWriteStream(outputPath);
    pdfDoc.pipe(writeStream);
    pdfDoc.end();

    writeStream.on("finish", () => resolve(outputPath));
    writeStream.on("error", reject);
  });

  return fileName;
}

/**
 * Helper to color table cells by score thresholds
 */
function getCellColor(value: number, standard: number): string {
  if (value < standard) return "red";
  if (value > standard) return "lawngreen";
  return "white";
}
