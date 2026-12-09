import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";

type CurriculumnType = {
  id: string;
  lession_name: string;
  day_of_class: string;
  start_class: string;
  class_loc: string;
};

const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: "#f8fafc",
    fontSize: 12,
  },
  title: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 25,
    color: "#1e293b",
  },
  header: {
    flexDirection: "row",
    backgroundColor: "#334155",
    padding: 10,
  },
  headerText: {
    color: "#ffffff",
    flex: 1,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    backgroundColor: "#ffffff",
  },
  cell: {
    flex: 1,
    textAlign: "center",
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
          <Text style={styles.headerText}>مکان</Text>
        </View>

        {data.map((item) => (
          <View style={styles.row} key={item.id}>
            <Text style={styles.cell}>{item.lession_name}</Text>
            <Text style={styles.cell}>{item.day_of_class}</Text>
            <Text style={styles.cell}>{item.start_class}</Text>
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