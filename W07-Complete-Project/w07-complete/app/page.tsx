import { LineChart02 } from "./components/line-chart-02";

export default function HomePage() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">W07 · DATABASE & WEB APPLICATION</p>
        <h1>Opening Trend Dashboard</h1>
        <p className="subtitle">
          การใช้งาน Sub Query เพื่อเปรียบเทียบค่า Opening ในแต่ละปี
          กับค่าเฉลี่ยของข้อมูลทั้งหมด
        </p>
      </header>

      <section className="panel">
        <div className="section-heading">
          <div>
            <h2>Opening Statistics by Release Year</h2>
            <p>Average, Maximum, Minimum และ Overall Average</p>
          </div>
          <span className="tag">MySQL + Next.js + Chart.js</span>
        </div>
        <LineChart02 />
      </section>

      <footer className="footer">
        W07 — Sub Query and Line Chart
      </footer>
    </main>
  );
}
