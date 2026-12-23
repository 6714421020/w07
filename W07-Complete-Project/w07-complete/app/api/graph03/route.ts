import { NextResponse } from "next/server";
import { executeQuery } from "../../../lib/db";
import type { RowDataPacket } from "mysql2/promise";

export const runtime = "nodejs";

interface OpeningByYear extends RowDataPacket {
  yr: number;
  avg_opening: number;
  max_opening: number;
  min_opening: number;
  overall_avg: number | null;
}

export async function GET() {
  try {
    const rows = await executeQuery<OpeningByYear>(`
      SELECT
        yr,
        ROUND(AVG(opening), 2) AS avg_opening,
        MAX(opening) AS max_opening,
        MIN(opening) AS min_opening,
        (SELECT ROUND(AVG(opening), 2) FROM topopening) AS overall_avg
      FROM (
        SELECT YEAR(release_date) AS yr, opening
        FROM topopening
        WHERE release_date IS NOT NULL AND opening IS NOT NULL
      ) AS yearly_data
      GROUP BY yr
      ORDER BY yr ASC;
    `);

    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET /api/graph03 failed:", error);
    return NextResponse.json(
      {
        message: "ไม่สามารถดึงข้อมูลกราฟได้ กรุณาตรวจสอบการเชื่อมต่อฐานข้อมูลและตาราง topopening"
      },
      { status: 500 }
    );
  }
}
