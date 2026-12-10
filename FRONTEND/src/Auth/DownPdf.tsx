import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";


import { Font } from "@react-pdf/renderer";

import VazirRegular from "../assets/font/Vazirmatn-Regular.ttf";
import VazirBold from "../assets/font/Vazirmatn-Bold.ttf";

Font.register({
  family: "Vazirmatn",
  fonts: [
    {
      src: VazirRegular,
      fontWeight: 400,
    },
    {
      src: VazirBold,
      fontWeight: 700,
    },
  ],
});

type CurriculumnType = {
  id: string;
  lession_name: string;
  day_of_class: string;
  start_class: string;
  week_type: string,
  class_loc: string;
};


const styles = StyleSheet.create({
  page: {
    paddingTop: 35,
    paddingHorizontal: 35,
    paddingBottom: 35,
    backgroundColor: "#8a8a8a",
    fontSize: 11,
    fontFamily: "Vazirmatn",
    borderRadius: 50,
  },

  // Header
  topHeader: {
    backgroundColor: "#172554",
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 25,
  },

  title: {
    fontSize: 22,
    fontWeight: 700,
    textAlign: "center",
    color: "#ffffff",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 10,
    textAlign: "center",
    color: "#BFDBFE",
  },

  // Table
  table: {
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row-reverse",
    backgroundColor: "#1E3A8A",
    paddingVertical: 14,
    paddingHorizontal: 8,
  },

  headerText: {
    flex: 1,
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: 700,
  },

  row: {
    flexDirection: "row-reverse",
    paddingVertical: 15,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
  },

  cell: {
    flex: 1,
    textAlign: "center",
    fontSize: 10,
    color: "#334155",
  },

  // Footer
  footer: {
    marginTop: 25,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#CBD5E1",
    textAlign: "center",
    fontSize: 9,
    color: "#64748B",
  },
});


function CurriculumnPDF({ data }: { data: CurriculumnType[] }) {
  return (
    <Document title="برنامه هفتگی">
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>برنامه هفتگی کلاس‌ها</Text>

        <View style={styles.header}>
          <Text style={styles.headerText}>نام درس</Text>
          <Text style={styles.headerText}>روز</Text>
          <Text style={styles.headerText}>ساعت</Text>
          <Text style={styles.headerText}>نوع هفته</Text>
          <Text style={styles.headerText}>مکان</Text>
        </View>

        {data.map((item) => (
          <View style={styles.row} key={item.id}>
            <Text style={styles.cell}>{item.lession_name}</Text>
            <Text style={styles.cell}>{item.day_of_class}</Text>
            <Text style={styles.cell}>{item.start_class}</Text>
            <Text style={styles.cell}>{item.week_type}</Text>
            <Text style={styles.cell}>{item.class_loc}</Text>
          </View>
        ))}
      </Page>
    </Document>
  );
}

export function DownloadCurriculumnPDF({
  data,
}: {
  data: CurriculumnType[];
}) {
  return (
    <PDFDownloadLink
      document={<CurriculumnPDF data={data} />}
      fileName="my-curriculumn.pdf"
        className="down_pdf_btn pdfs_btns"
    >
      دانلود pdf
    </PDFDownloadLink>
  );
}